import { CodeBlock } from "@/module/component-doc/CodeBlock";
import { TemporaryOnThisPage } from "@/module/component-doc/TemporaryOnThisPage";
import { Text } from "@/components/ui/typography/Typography";
import { CountUp } from "@/components/text/CountUp";

const pageSections = [
  { id: "preview", title: "Preview" },
  { id: "installation", title: "Installation" },
  { id: "usage", title: "Usage" },
  { id: "api-reference", title: "API Reference" },
];

const importCode = `import { CountUp } from "@/components/text/CountUp";`;

const usageCode = `<CountUp
  start={0}
  end={12840}
  trigger="in-view"
  transition={{ delay: 0.15, duration: 2 }}
  viewport={{ once: true, amount: 0.5 }}
  separator=","
  className="text-5xl font-semibold text-fg"
/>`;

const props = [
  {
    name: "start",
    type: "number",
    defaultValue: "-",
    description: "The number shown before the animation starts.",
  },
  {
    name: "end",
    type: "number",
    defaultValue: "-",
    description: "The number the animation counts toward.",
  },
  {
    name: "delay",
    type: "number",
    defaultValue: "0",
    description: "Delay before counting begins, in seconds.",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "1",
    description: "How long the count animation runs, in seconds.",
  },
  {
    name: "startWhen",
    type: "boolean",
    defaultValue: "undefined",
    description:
      "Manual trigger flag. Use with trigger=\"manual\" for coordinated sections.",
  },
  {
    name: "trigger",
    type: '"immediate" | "in-view" | "manual"',
    defaultValue: '"immediate"',
    description: "Controls when the count starts.",
  },
  {
    name: "transition",
    type: "{ delay?: number; duration?: number }",
    defaultValue: "delay / duration props",
    description: "Framer-like timing object for delay and duration.",
  },
  {
    name: "viewport",
    type: "{ once?: boolean; amount?: number | 'some' | 'all'; margin?: string }",
    defaultValue: "{ once: true }",
    description: "IntersectionObserver options for trigger=\"in-view\".",
  },
  {
    name: "separator",
    type: "string",
    defaultValue: '","',
    description: "Thousands separator used while formatting the number.",
  },
  {
    name: "seperator",
    type: "string",
    defaultValue: "undefined",
    description: "Compatibility alias for separator.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Classes forwarded to the root text wrapper.",
  },
];

export default function CountUpPage() {
  return (
    <>
      <main className="no-scrollbar h-full min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <article className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Text variant="h1">CountUp</Text>
            <Text variant="muted">
              Animate numeric values for stats, metrics, and compact data
              highlights.
            </Text>
          </header>

          <div className="flex flex-col gap-12">
            <section id="preview" className="scroll-mt-20">
              <div className="flex min-h-72 items-center justify-center rounded-b-none rounded-t-radius border border-border bg-canvas p-8">
                <CountUp
                  start={0}
                  end={12840}
                  trigger="in-view"
                  transition={{ delay: 0.15, duration: 2 }}
                  viewport={{ once: true, amount: 0.5 }}
                  separator=","
                  className="text-5xl font-semibold leading-none text-fg"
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
              <CodeBlock code="cyan add count-up" language="terminal" />
              <Text variant="muted">
                Copy `components/text/CountUp` into your project. The component
                uses the shared `cn` helper from `@/lib/utils`.
              </Text>
            </section>

            <section id="usage" className="flex scroll-mt-20 flex-col gap-4">
              <Text variant="h2">Usage</Text>
              <CodeBlock code={importCode} language="tsx" />
              <CodeBlock code={usageCode} language="tsx" />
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
