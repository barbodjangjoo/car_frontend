import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";

const source = fs.readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");
function worker(overrides = {}) {
  const listeners = {};
  const storage = {
    match: async () => undefined,
    open: async () => ({ put: async () => {}, addAll: async () => {} }),
    keys: async () => [],
    delete: async () => true,
    ...overrides.caches,
  };
  vm.runInNewContext(source, {
    URL,
    Response,
    Set,
    self: {
      location: { origin: "https://car.test" },
      addEventListener: (name, handler) => {
        listeners[name] = handler;
      },
    },
    caches: storage,
    fetch: overrides.fetch ?? (async () => new Response("asset")),
  });
  return listeners;
}
function request(path, mode = "cors", headers = {}) {
  return {
    url: "https://car.test" + path,
    method: "GET",
    mode,
    headers: new Headers(headers),
  };
}
function dispatch(handler, req) {
  const pending = [];
  let response;
  handler({
    request: req,
    respondWith: (p) => {
      response = Promise.resolve(p);
    },
    waitUntil: (p) => pending.push(p),
  });
  return { response, pending };
}
test("API and authenticated requests bypass caching", () => {
  const { fetch } = worker();
  assert.equal(dispatch(fetch, request("/api/user-cars")).response, undefined);
  assert.equal(
    dispatch(fetch, request("/assets/app.js", "cors", { authorization: "Bearer demo" }))
      .response,
    undefined,
  );
});
test("offline navigation returns the cached public shell", async () => {
  const { fetch } = worker({
    fetch: async () => {
      throw new Error("offline");
    },
    caches: { match: async () => new Response("shell") },
  });
  const { response } = dispatch(fetch, request("/garage", "navigate"));
  assert.equal(await (await response).text(), "shell");
});
test("offline navigation without cache returns a valid response", async () => {
  const { fetch } = worker({
    fetch: async () => {
      throw new Error("offline");
    },
  });
  const { response } = dispatch(fetch, request("/garage", "navigate"));
  assert.equal((await response).status, 503);
});
test("cache quota failure does not reject a successful asset response", async () => {
  const { fetch } = worker({
    caches: {
      open: async () => ({
        put: async () => {
          throw new Error("quota");
        },
      }),
    },
  });
  const result = dispatch(fetch, request("/assets/app.js"));
  assert.equal(await (await result.response).text(), "asset");
  await assert.doesNotReject(Promise.all(result.pending));
});
test("offline asset miss returns a valid response", async () => {
  const { fetch } = worker({
    fetch: async () => {
      throw new Error("offline");
    },
  });
  const result = dispatch(fetch, request("/assets/app.js"));
  assert.equal((await result.response).status, 503);
});
test("activation only deletes obsolete caches owned by this app", async () => {
  const removed = [];
  let pending;
  const { activate } = worker({
    caches: {
      keys: async () => ["other-app", "carhouse-ui-v2", "carhouse-ui-v3"],
      delete: async (name) => {
        removed.push(name);
        return true;
      },
    },
  });
  activate({
    waitUntil: (p) => {
      pending = p;
    },
  });
  await pending;
  assert.deepEqual(removed, ["carhouse-ui-v2"]);
});
