import { CodeBlock } from "@/site/docs/components/CodeBlock";
import { TemporaryOnThisPage } from "@/site/docs/components/TemporaryOnThisPage";
import { Text } from "@/components/ui/typography/Typography";
import { CounterExample } from "@/site/docs/examples/CounterExample";

const pageSections = [
  { id: "preview", title: "Preview" },
  { id: "installation", title: "Installation" },
  { id: "usage", title: "Usage" },
  { id: "api-reference", title: "API Reference" },
];

const importCode = `import { Counter } from "@/components/animate/counter";`;

const usageCode = `<Counter
  value={128}
  trigger="in-view"
  viewport={{ once: true, amount: 0.5 }}
  places={[100000, 10000, 1000, 100, 10, 1]}
  allowNegative
  transition={{ duration: 0.55 }}
  className="text-5xl font-semibold text-fg"
/>`;

const props = [
  {
    name: "value",
    type: "number",
    defaultValue: "-",
    description: "The numeric value to display in the counter.",
  },
  {
    name: "places",
    type: '(number | ".")[]',
    defaultValue: "auto",
    description:
      'Defines which digit positions to display. Use "." for the decimal point.',
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "0.45",
    description: "Digit reel transition duration, in seconds.",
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
    description: "Controls when the counter begins animating.",
  },
  {
    name: "transition",
    type: "{ duration?: number }",
    defaultValue: "duration prop",
    description: "Framer-like timing object for digit reel transitions.",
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
    description: "Thousands separator.",
  },
  {
    name: "decimals",
    type: "number",
    defaultValue: "auto",
    description: "Decimal places to display.",
  },
  {
    name: "allowNegative",
    type: "boolean",
    defaultValue: "false",
    description: "Allows negative values to render with a minus sign.",
  },
  {
    name: "prefix",
    type: "string",
    defaultValue: '""',
    description: "Text shown before the number.",
  },
  {
    name: "suffix",
    type: "string",
    defaultValue: '""',
    description: "Text shown after the number.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Classes forwarded to the root wrapper.",
  },
];

export default function CounterPage() {
  return (
    <>
      <main className="no-scrollbar h-full min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <article className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Text variant="h1">Counter</Text>
            <Text variant="muted">
              Odometer-style numeric animation for stats, metrics, and data
              highlights.
            </Text>
          </header>

          <div className="flex flex-col gap-12">
            <section id="preview" className="scroll-mt-20">
              <div className="flex min-h-72 items-center justify-center rounded-b-none rounded-t-radius border border-border bg-canvas p-8">
                <CounterExample />
              </div>

              <CodeBlock
                code={usageCode}
                language="tsx"
                className="-mt-px rounded-t-none"
              />
            </section>

            <section id="installation" className="flex scroll-mt-20 flex-col gap-4">
              <Text variant="h2">Installation</Text>
              <CodeBlock code="cyan add counter" language="terminal" />
              <Text variant="muted">
                Copy `components/animate/counter` into your project. The
                component uses CSS modules and the shared `cn` helper from
                `@/lib/cn`.
              </Text>
            </section>

            <section id="usage" className="flex scroll-mt-20 flex-col gap-4">
              <Text variant="h2">Usage</Text>
              <CodeBlock code={importCode} language="tsx" />
              <CodeBlock code={usageCode} language="tsx" />
            </section>

            <section id="api-reference" className="flex scroll-mt-20 flex-col gap-4">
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
