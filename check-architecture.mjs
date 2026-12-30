import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve("src");
const errors = [];
const graph = new Map();
const files = fs
  .readdirSync(root, { recursive: true })
  .filter((file) => /\.tsx?$/.test(file));
const resolve = (source, relative) => {
  const base = path.resolve(path.dirname(source), relative);
  return [base + ".ts", base + ".tsx", path.join(base, "index.ts")].find((file) =>
    fs.existsSync(file),
  );
};
for (const file of files) {
  const absolute = path.join(root, file);
  const local = file.replaceAll("\\", "/");
  if (/^(ui|pages|components)\/|^(api|auth|theme|App)\./.test(local))
    errors.push(`Legacy module: ${local}`);
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(absolute, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );
  const dependencies = [];
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const specifier = statement.moduleSpecifier.text;
    if (!specifier.startsWith(".")) continue;
    const dependency = resolve(absolute, specifier);
    if (!dependency) continue;
    const target = path.relative(root, dependency).replaceAll("\\", "/");
    if (local.startsWith("shared/") && !target.startsWith("shared/"))
      errors.push(`${local} must not import ${target}`);
    if (local.startsWith("entities/") && !/^(entities|shared)\//.test(target))
      errors.push(`${local} must not import ${target}`);
    dependencies.push(dependency);
  }
  graph.set(absolute, dependencies);
}
const complete = new Set();
function visit(file, stack = []) {
  if (stack.includes(file)) {
    errors.push(
      "Import cycle: " + [...stack, file].map((f) => path.relative(root, f)).join(" -> "),
    );
    return;
  }
  if (complete.has(file)) return;
  for (const dependency of graph.get(file) || []) visit(dependency, [...stack, file]);
  complete.add(file);
}
for (const file of graph.keys()) visit(file);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  `Architecture passed: ${files.length} modules, no legacy modules, boundary violations or static import cycles.`,
);
