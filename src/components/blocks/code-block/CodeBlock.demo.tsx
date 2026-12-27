"use client";

import { CodeBlock, type CodeLanguage } from "./CodeBlock";

const SAMPLES: Record<string, string> = {
  react: `export function Hello({ name }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
    </div>
  );
}`,
  python: `def greet(users):
    for user in users:
        if user.active:
            print(f"Hello, {user.name}!")`,
  javascript: `function sum(values) {
  return values.reduce((total, n) => total + n, 0);
}`,
  html: `<article class="card">
  <h2>Title</h2>
  <p>Body text</p>
</article>`,
};

const VARIANTS = (
  ["react", "python", "javascript", "html"] as CodeLanguage[]
).map((language) => ({ language, code: SAMPLES[language] }));

export function Playground({ values }: { values: Record<string, string> }) {
  const language = (values.language || "react") as CodeLanguage;
  return (
    <CodeBlock
      code={SAMPLES[language]}
      language={language}
      startLine={Number(values.startLine || 1)}
      showLineNumbers={values.showLineNumbers !== "false"}
      indentGuides={values.indentGuides === "true"}
    />
  );
}

export function DefaultPreview() {
  return <CodeBlock code={SAMPLES.react} language="react" />;
}

export function SwitcherPreview() {
  return <CodeBlock variants={VARIANTS} />;
}

export function LinesPreview() {
  return (
    <CodeBlock
      code={SAMPLES.python}
      language="python"
      startLine={219}
      highlightedLines={[220]}
    />
  );
}

export function DiffPreview() {
  return (
    <CodeBlock
      language="javascript"
      code={`const config = {\n  appDir: false,\n  appDir: true,\n};`}
      removedLines={[2]}
      addedLines={[3]}
    />
  );
}
