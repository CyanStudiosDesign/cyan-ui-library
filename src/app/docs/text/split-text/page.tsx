import { CodeBlock } from "@/module/component-doc/CodeBlock";
import { TemporaryOnThisPage } from "@/module/component-doc/TemporaryOnThisPage";
import { Text } from "@/components/ui/typography/Typography";
import { TextSplit } from "@/components/text/SplitText";

const pageSections = [
  { id: "preview", title: "Preview" },
  { id: "installation", title: "Installation" },
  { id: "usage", title: "Usage" },
  { id: "examples", title: "Examples" },
  { id: "api-reference", title: "API Reference" },
];

const importCode = `import { TextSplit } from "@/components/text/SplitText";`;

const usageCode = `<TextSplit
  text="Design systems should feel alive"
  splitType="chars"
  direction="up"
  duration={0.45}
  staggerDelay={0.075}
  className="text-3xl font-semibold text-fg"
/>`;

const wordsCode = `<TextSplit
  text="Animate by full words for calmer editorial motion."
  splitType="words"
  direction="right"
  delay={0.15}
  duration={0.5}
  staggerDelay={0.14}
  className="text-xl text-fg-muted"
/>`;

const linesCode = `<TextSplit
  text={"Interface motion\\nshould clarify state\\nwithout stealing focus"}
  splitType="lines"
  from={{ opacity: 0, y: 18, filter: "blur(6px)" }}
  to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
  startWhen
  duration={0.8}
  staggerDelay={0.14}
  className="text-2xl font-medium leading-tight text-fg"
/>`;

const props = [
  {
    name: "text",
    type: "string",
    defaultValue: "-",
    description: "The text to split and animate.",
  },
  {
    name: "splitType",
    type: '"chars" | "words" | "lines"',
    defaultValue: '"chars"',
    description:
      "Controls whether characters, words, or newline-delimited lines are animated.",
  },
  {
    name: "mode",
    type: '"chars" | "words" | "lines"',
    defaultValue: "undefined",
    description: "Compatibility alias for splitType.",
  },
  {
    name: "direction",
    type: '"up" | "down" | "left" | "right" | "none"',
    defaultValue: '"up"',
    description: "Sets the initial movement direction for each animated part.",
  },
  {
    name: "from",
    type: "{ opacity?: number; x?: number | string; y?: number | string; scale?: number; filter?: string }",
    defaultValue: "direction preset",
    description: "Custom starting visual state for every split part.",
  },
  {
    name: "to",
    type: "{ opacity?: number; x?: number | string; y?: number | string; scale?: number; filter?: string }",
    defaultValue: "{ opacity: 1, x: 0, y: 0, scale: 1 }",
    description: "Custom ending visual state for every split part.",
  },
  {
    name: "startWhen",
    type: "boolean",
    defaultValue: "true",
    description:
      "Controls whether the animation starts. Pass an in-view boolean when needed.",
  },
  {
    name: "delay",
    type: "number",
    defaultValue: "0",
    description: "Initial delay before the stagger begins, in seconds.",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "0.7",
    description: "Duration of each animated part, in seconds.",
  },
  {
    name: "staggerDelay",
    type: "number",
    defaultValue: "auto",
    description:
      "Delay between each animated character, word, or line, in seconds.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Classes forwarded to the root text wrapper.",
  },
];

export default function SplitTextPage() {
  return (
    <>
      <main className="no-scrollbar h-full min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <article className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Text variant="h1">Split Text</Text>
            <Text variant="muted">
              Stagger characters, words, or lines while keeping the full text
              available to assistive technology.
            </Text>
          </header>

          <div className="flex flex-col gap-12">
            <section id="preview" className="scroll-mt-20">
              <div className="flex min-h-72 items-center justify-center rounded-b-none rounded-t-radius border border-border bg-canvas p-8">
                <TextSplit
                  text="Design systems should feel alive"
                  splitType="chars"
                  direction="down"
                  duration={2.45}
                  staggerDelay={0.075}
                  className="text-center text-3xl font-semibold leading-tight text-fg md:text-4xl"
                />
              </div>

              <CodeBlock
                code={usageCode}
                language="tsx"
                className="-mt-px rounded-t-none"
              />
            </section>

            <section
              id="installation"
              className="flex scroll-mt-20 flex-col gap-4"
            >
              <Text variant="h2">Installation</Text>
              <CodeBlock code="cyan add split-text" language="terminal" />
              <Text variant="muted">
                Copy `components/text/SplitText` into your project. The
                component uses CSS modules and the shared `cn` helper from
                `@/lib/utils`.
              </Text>
            </section>

            <section id="usage" className="flex scroll-mt-20 flex-col gap-4">
              <Text variant="h2">Usage</Text>
              <CodeBlock code={importCode} language="tsx" />
              <CodeBlock code={usageCode} language="tsx" />
            </section>

            <section id="examples" className="flex scroll-mt-20 flex-col gap-6">
              <Text variant="h2">Examples</Text>

              <div className="flex flex-col gap-4">
                <div className="flex min-h-52 items-center justify-center rounded-b-none rounded-t-radius border border-border bg-canvas p-8">
                  <TextSplit
                    text="Animate by full words for calmer editorial motion."
                    splitType="words"
                    direction="right"
                    delay={0.15}
                    duration={0.5}
                    staggerDelay={0.14}
                    className="max-w-xl text-center text-xl leading-normal text-fg-muted"
                  />
                </div>

                <CodeBlock
                  code={wordsCode}
                  language="tsx"
                  className="-mt-4 rounded-t-none"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex min-h-56 items-center justify-center rounded-b-none rounded-t-radius border border-border bg-canvas p-8">
                  <TextSplit
                    text={
                      "Interface motion\nshould clarify state\nwithout stealing focus"
                    }
                    splitType="lines"
                    from={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                    to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    startWhen
                    duration={0.8}
                    staggerDelay={0.14}
                    className="text-center text-2xl font-medium leading-tight text-fg"
                  />
                </div>

                <CodeBlock
                  code={linesCode}
                  language="tsx"
                  className="-mt-4 rounded-t-none"
                />
              </div>
            </section>

            <section
              id="api-reference"
              className="flex scroll-mt-20 flex-col gap-4"
            >
              <Text variant="h2">API Reference</Text>

              <div className="overflow-x-auto rounded-radius border border-border">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-surface">
                    <tr className="border-b border-border">
                      <th className="px-4 py-3">
                        <Text variant="label">Prop</Text>
                      </th>
                      <th className="px-4 py-3">
                        <Text variant="label">Type</Text>
                      </th>
                      <th className="px-4 py-3">
                        <Text variant="label">Default</Text>
                      </th>
                      <th className="px-4 py-3">
                        <Text variant="label">Description</Text>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.map((prop) => (
                      <tr
                        key={prop.name}
                        className="border-b border-border last:border-b-0"
                      >
                        <td className="px-4 py-3 align-top">
                          <Text variant="code">{prop.name}</Text>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <Text variant="small">{prop.type}</Text>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <Text variant="small">{prop.defaultValue}</Text>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <Text variant="muted">{prop.description}</Text>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </article>
      </main>

      <TemporaryOnThisPage sections={pageSections} />
    </>
  );
}
