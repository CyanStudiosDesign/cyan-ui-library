import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
const issues = [];
const requiredReadmeSections = [
  "Installation",
  "Import",
  "Usage",
  "API",
  "Accessibility",
  "Dependencies",
  "Examples",
];

const docs = loadComponentDocs();
const dependencies = loadTypeScriptModule(
  "src/registry/dependencies.ts",
).componentDependencies;
const categories = loadTypeScriptModule(
  "src/registry/categories.ts",
).componentCategories;
const previewKeys = new Set(
  [...read("src/registry/previews.ts").matchAll(
    /^[ ]{2}"([^"]+)": [A-Za-z_$][\w$]*,/gm,
  )].map((match) => match[1]),
);
const categorizedSlugs = new Set(Object.values(categories).flat());

for (const doc of docs) {
  if (!(doc.slug in dependencies)) {
    issues.push(`Missing dependency metadata for "${doc.slug}".`);
  }

  if (!categorizedSlugs.has(doc.slug)) {
    issues.push(`Missing category metadata for "${doc.slug}".`);
  }

  for (const example of doc.examples) {
    if (!previewKeys.has(example.previewKey)) {
      issues.push(
        `Missing preview "${example.previewKey}" used by "${doc.slug}".`,
      );
    }
  }
}

for (const [name, metadata] of Object.entries(dependencies)) {
  for (const sourceFile of metadata.sourceFiles) {
    if (!fs.existsSync(path.join(root, sourceFile))) {
      issues.push(`Missing source file "${sourceFile}" used by "${name}".`);
      continue;
    }

    const source = read(sourceFile);
    if (
      /\bfrom\s+["']next\//.test(source) ||
      /\brequire\(\s*["']next\//.test(source)
    ) {
      issues.push(
        `Framework-specific Next.js import found in reusable source "${sourceFile}".`,
      );
    }
  }

  if (metadata.peerDependencies.includes("next")) {
    issues.push(`Reusable component "${name}" declares Next.js as a peer.`);
  }

  for (const dependency of [
    ...metadata.components,
    ...metadata.providers,
  ]) {
    if (!(dependency in dependencies)) {
      issues.push(`Unknown dependency "${dependency}" used by "${name}".`);
    }
  }

  const componentDirectory = path.dirname(metadata.sourceFiles[0]);
  const directory = path.join(root, componentDirectory);
  const readmeFile = fs.existsSync(directory) && fs.readdirSync(directory, { withFileTypes: true })
    .find((entry) => entry.isFile() && entry.name.toLowerCase() === "readme.md");

  if (!readmeFile) {
    issues.push(`Missing README for "${name}".`);
    continue;
  }

  const readme = read(path.join(componentDirectory, readmeFile.name));
  for (const section of requiredReadmeSections) {
    if (!readme.includes(`## ${section}`)) {
      issues.push(`README for "${name}" is missing "${section}".`);
    }
  }

  detectCycle(name, [], dependencies);
}

if (issues.length > 0) {
  console.error(
    `Registry validation failed:\n${[...new Set(issues)]
      .map((issue) => `- ${issue}`)
      .join("\n")}`,
  );
  process.exit(1);
}

console.log(
  `Registry valid: ${docs.length} documented components, ` +
    `${Object.keys(dependencies).length} dependency records, ` +
    `${previewKeys.size} lazy previews.`,
);

function loadComponentDocs() {
  const directory = path.join(root, "src/registry/components");
  const records = [];

  for (const file of fs.readdirSync(directory).filter((name) =>
    name.endsWith(".ts"),
  )) {
    let source = fs.readFileSync(path.join(directory, file), "utf8");
    const variable = source.match(/export const (\w+Doc)\s*:/)?.[1];

    if (!variable) continue;

    source = source
      .replace(/^import type[^\n]*\n/gm, "")
      .replace(/export const /g, "const ");
    source = ts.transpileModule(
      `${source}\nglobalThis.result = ${variable};`,
      {
        compilerOptions: {
          module: ts.ModuleKind.None,
          target: ts.ScriptTarget.ES2020,
        },
      },
    ).outputText;

    const context = {};
    vm.createContext(context);
    vm.runInContext(source, context);
    records.push(context.result);
  }

  return records;
}

function loadTypeScriptModule(file) {
  const source = ts.transpileModule(read(file), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  const moduleExports = {};
  const evaluate = new Function("exports", source);
  evaluate(moduleExports);
  return moduleExports;
}

function detectCycle(name, ancestors, records) {
  if (ancestors.includes(name)) {
    issues.push(
      `Dependency cycle detected: ${[...ancestors, name].join(" -> ")}.`,
    );
    return;
  }

  const metadata = records[name];
  for (const dependency of [
    ...metadata.components,
    ...metadata.providers,
  ]) {
    if (dependency in records) {
      detectCycle(dependency, [...ancestors, name], records);
    }
  }
}

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}
