import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
const componentsRoot = path.join(root, "src/components");
const generatedDir = path.join(root, "src/registry/_generated");

const metaFiles = findMetaFiles(componentsRoot).sort();

const entries = metaFiles.map((metaFilePath) => {
  const relMeta = path.relative(root, metaFilePath).replaceAll(path.sep, "/");
  const componentDir = path.dirname(metaFilePath);
  const relDir = path.relative(root, componentDir).replaceAll(path.sep, "/");
  const { variable, meta } = loadMetaModule(metaFilePath);

  const demoFile = fs
    .readdirSync(componentDir)
    .find((name) => name.endsWith(".demo.tsx"));
  const relDemo = demoFile ? `${relDir}/${demoFile}` : null;

  const sourceFiles = fs
    .readdirSync(componentDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        !entry.name.endsWith(".meta.ts") &&
        !entry.name.endsWith(".demo.tsx") &&
        entry.name.toLowerCase() !== "readme.md",
    )
    .map((entry) => `${relDir}/${entry.name}`)
    .sort();

  const { utilities, components, providers } = inferInternalDeps(
    sourceFiles,
    meta.slug,
  );

  return {
    relMeta,
    relDemo,
    variable,
    meta,
    sourceFiles,
    utilities,
    components,
    providers: [
      ...new Set([...providers, ...(meta.dependencies?.providers ?? [])]),
    ],
    packages: [...(meta.dependencies?.packages ?? [])],
    peerDependencies: [
      ...(meta.dependencies?.peerDependencies ?? ["react", "tailwindcss"]),
    ],
  };
});

fs.mkdirSync(generatedDir, { recursive: true });

writeGenerated("meta-docs.ts", generateMetaDocs(entries));
writeGenerated("meta-categories.ts", generateMetaCategories(entries));
writeGenerated("meta-dependencies.ts", generateMetaDependencies(entries));
writeGenerated("meta-previews.ts", generateMetaPreviews(entries));
writeGenerated("playground-previews.ts", generatePlaygroundPreviews(entries));
writeGenerated("playground-configs.ts", generatePlaygroundConfigs(entries));

console.log(
  `Generated registry for ${entries.length} meta-driven component(s): ${entries
    .map((e) => e.meta.slug)
    .join(", ") || "none"}.`,
);

function findMetaFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findMetaFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".meta.ts")) {
      results.push(full);
    }
  }
  return results;
}

function loadMetaModule(filePath) {
  let source = fs.readFileSync(filePath, "utf8");
  const variable = source.match(/export const (\w+Meta)\s*:/)?.[1];
  if (!variable) {
    throw new Error(
      `Expected an exported "<name>Meta: ComponentMeta" in ${path.relative(root, filePath)}`,
    );
  }

  source = source
    .replace(/^import type[^\n]*\n/gm, "")
    .replace(/export const /g, "const ");

  const transpiled = ts.transpileModule(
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
  vm.runInContext(transpiled, context);
  return { variable, meta: context.result };
}

function inferInternalDeps(sourceFiles, selfSlug) {
  const utilities = new Set();
  const components = new Set();
  const providers = new Set();

  for (const relFile of sourceFiles) {
    const content = fs.readFileSync(path.join(root, relFile), "utf8");
    const importMatches = [
      ...content.matchAll(/from\s+["'](@\/[^"']+)["']/g),
    ].map((m) => m[1]);

    for (const specifier of importMatches) {
      if (specifier === "@/lib/cn") utilities.add("cn");
      else if (specifier === "@/lib/animate") utilities.add("animate");
      else if (specifier === "@/lib/feel") utilities.add("feel");
      else if (specifier === "@/lib/sound-engine") utilities.add("soundEngine");
      else if (specifier.startsWith("@/lib/liquid-emerge")) {
        utilities.add("liquidEmerge");
      } else if (specifier.startsWith("@/lib/liquid-glass")) {
        utilities.add("liquidGlass");
      } else if (specifier.startsWith("@/lib/glass-light") || specifier.includes("GlassLight.module.css")) {
        utilities.add("glassLight");
      } else if (
        specifier.startsWith("@/lib/glass-optics") ||
        specifier.startsWith("@/lib/glass-tempo") ||
        specifier.includes("GlassEffects.module.css")
      ) {
        utilities.add("glassMaterial");
      } else if (
        specifier.startsWith("@/motion/wavy") ||
        specifier.startsWith("@/motion/useWavyMotion") ||
        specifier.startsWith("@/motion/WavyMergeGroup")
      ) {
        utilities.add("wavyMotion");
      } else if (specifier.startsWith("@/motion")) {
        utilities.add("motion");
      } else if (specifier.startsWith("@/components/providers/")) {
        const name = specifier.split("/")[3];
        if (name) providers.add(name.endsWith("-provider") ? name : `${name}-provider`);
      } else if (specifier.startsWith("@/components/")) {
        const parts = specifier.split("/");
        const slug = parts[3];
        if (slug && slug !== selfSlug) components.add(slug);
      }
    }
  }

  return {
    utilities: [...utilities],
    components: [...components],
    providers: [...providers],
  };
}

function toImportAlias(relPath) {
  return `@/${relPath.replace(/^src\//, "").replace(/\.(ts|tsx)$/, "")}`;
}

function toPascal(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function generateMetaDocs(items) {
  const imports = items
    .map((item) => `import { ${item.variable} } from "${toImportAlias(item.relMeta)}";`)
    .join("\n");

  const docsArray = items
    .map((item) => `  toComponentDoc(${item.variable}),`)
    .join("\n");

  return `// AUTO-GENERATED by scripts/generate-registry.mjs. Do not edit manually.
/* eslint-disable no-restricted-imports */
import type { ComponentDoc, ComponentMeta } from "@/registry/types";
${imports}

function toComponentDoc(meta: ComponentMeta): ComponentDoc {
  return {
    slug: meta.slug,
    title: meta.title,
    isNew: meta.isNew,
    gridSpan: meta.gridSpan,
    description: meta.description,
    installation: meta.installation ?? {},
    usage: meta.usage,
    composition: meta.composition,
    examples: meta.examples.map(({ demo, ...rest }) => ({
      ...rest,
      previewKey: \`\${meta.slug}--\${demo}\`,
    })),
    props: meta.props,
  };
}

export const metaComponentDocs: ComponentDoc[] = [
${docsArray}
];
`;
}

function generateMetaCategories(items) {
  const grouped = {
    blocks: [],
    fluid: [],
    inputs: [],
    navigation: [],
    feedback: [],
    layout: [],
    display: [],
    text: [],
    animate: [],
    effect: [],
    charts: [],
  };

  for (const item of items) {
    if (!grouped[item.meta.category]) {
      throw new Error(`Unknown category "${item.meta.category}" in ${item.relMeta}`);
    }
    grouped[item.meta.category].push(item.meta.slug);
  }

  return `// AUTO-GENERATED by scripts/generate-registry.mjs. Do not edit manually.
export const metaComponentCategories = ${JSON.stringify(grouped, null, 2)} as const;
`;
}

function generateMetaDependencies(items) {
  const record = {};
  for (const item of items) {
    record[item.meta.slug] = {
      sourceFiles: item.sourceFiles,
      components: item.components,
      providers: item.providers,
      utilities: item.utilities,
      packages: item.packages,
      peerDependencies: item.peerDependencies,
    };
  }

  return `// AUTO-GENERATED by scripts/generate-registry.mjs. Do not edit manually.
export const metaComponentDependencies = ${JSON.stringify(record, null, 2)} as const;
`;
}

function generateMetaPreviews(items) {
  const lazyDefs = [];
  const mapEntries = [];
  const seenKeys = new Set();

  for (const item of items) {
    if (!item.relDemo) continue;
    const importPath = toImportAlias(item.relDemo);
    for (const example of item.meta.examples) {
      const key = `${item.meta.slug}--${example.demo}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      const varName = `${toPascal(item.meta.slug)}${example.demo}Preview`;
      lazyDefs.push(
        `const ${varName} = lazy(() =>\n  import("${importPath}").then((m) => ({ default: m.${example.demo} })),\n);`,
      );
      mapEntries.push(`  "${key}": ${varName},`);
    }
  }

  return `// AUTO-GENERATED by scripts/generate-registry.mjs. Do not edit manually.
import { lazy, type ComponentType, type LazyExoticComponent } from "react";

type PreviewComponent = LazyExoticComponent<ComponentType>;

${lazyDefs.join("\n\n")}

export const metaPreviewMap: Record<string, PreviewComponent> = {
${mapEntries.join("\n")}
};
`;
}

function generatePlaygroundPreviews(items) {
  const lazyDefs = [];
  const mapEntries = [];

  for (const item of items) {
    if (!item.meta.playground || !item.relDemo) continue;
    const importPath = toImportAlias(item.relDemo);
    const varName = `${toPascal(item.meta.slug)}PlaygroundPreview`;
    lazyDefs.push(
      `const ${varName} = lazy(() =>\n  import("${importPath}").then((m) => ({ default: m.Playground })),\n);`,
    );
    mapEntries.push(`  "${item.meta.slug}": ${varName},`);
  }

  return `// AUTO-GENERATED by scripts/generate-registry.mjs. Do not edit manually.
import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export type PlaygroundPreviewComponent = LazyExoticComponent<
  ComponentType<{ values: Record<string, string> }>
>;

${lazyDefs.join("\n\n")}

export const playgroundPreviewMap: Record<string, PlaygroundPreviewComponent> = {
${mapEntries.join("\n")}
};
`;
}

function generatePlaygroundConfigs(items) {
  const playgroundItems = items.filter((item) => Boolean(item.meta.playground));
  const imports = playgroundItems
    .map((item) => `import { ${item.variable} } from "${toImportAlias(item.relMeta)}";`)
    .join("\n");
  const entries = playgroundItems
    .map((item) => `  "${item.meta.slug}": ${item.variable}.playground!,`)
    .join("\n");

  return `// AUTO-GENERATED by scripts/generate-registry.mjs. Do not edit manually.
/* eslint-disable no-restricted-imports */
import type { PlaygroundConfig } from "@/registry/types";
${imports}

export const playgroundConfigMap: Record<string, PlaygroundConfig> = {
${entries}
};
`;
}

function writeGenerated(filename, content) {
  fs.writeFileSync(path.join(generatedDir, filename), content, "utf8");
}
