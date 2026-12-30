import ts from "typescript";
import path from "node:path";

const root = process.cwd();
const findings = [];
const checked = new Set();
for (const name of ["tsconfig.json", "tsconfig.node.json"]) {
  const config = ts.readConfigFile(path.join(root, name), ts.sys.readFile);
  if (config.error)
    throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, " "));
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
  if (parsed.errors.length)
    throw new Error(
      ts.formatDiagnosticsWithColorAndContext(parsed.errors, {
        getCurrentDirectory: () => root,
        getCanonicalFileName: (f) => f,
        getNewLine: () => "\n",
      }),
    );
  const host = {
    getScriptFileNames: () => parsed.fileNames,
    getScriptVersion: () => "1",
    getScriptSnapshot: (file) => {
      const text = ts.sys.readFile(file);
      return text === undefined ? undefined : ts.ScriptSnapshot.fromString(text);
    },
    getCurrentDirectory: () => root,
    getCompilationSettings: () => parsed.options,
    getDefaultLibFileName: (options) => ts.getDefaultLibFilePath(options),
    fileExists: ts.sys.fileExists,
    readFile: ts.sys.readFile,
    readDirectory: ts.sys.readDirectory,
    directoryExists: ts.sys.directoryExists,
    getDirectories: ts.sys.getDirectories,
  };
  const service = ts.createLanguageService(host);
  try {
    for (const file of parsed.fileNames) {
      checked.add(file);
      // Editor suggestions contain @deprecated diagnostics omitted by normal tsc output.
      for (const diagnostic of service.getSuggestionDiagnostics(file)) {
        const position = diagnostic.file?.getLineAndCharacterOfPosition(
          diagnostic.start ?? 0,
        );
        findings.push(
          `${path.relative(root, file)}:${(position?.line ?? 0) + 1} TS${diagnostic.code}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, " ")}`,
        );
      }
    }
  } finally {
    service.dispose();
  }
}
if (findings.length) {
  console.error(findings.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `Checked ${checked.size} TypeScript files: no deprecated usages or editor suggestions.`,
  );
