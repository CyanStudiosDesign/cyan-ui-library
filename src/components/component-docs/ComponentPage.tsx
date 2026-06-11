import type { ComponentDoc } from "@/types/component-doc";
import { Text } from "@/components/ui/typography/Typography";
import { CodeBlock } from "./CodeBlock";
import { ComponentPreview } from "./ComponentPreview";

interface ComponentPageProps {
  doc: ComponentDoc;
}

export function ComponentPage({ doc }: ComponentPageProps) {
  return (
    <article className="min-w-0">
      <header className="mb-8">
        <Text variant="h1">{doc.title}</Text>

        <Text variant="lead" className="mt-3 max-w-2xl">
          {doc.description}
        </Text>
      </header>

      <section id="preview" className="scroll-mt-20">
        <ComponentPreview
          previewKey={doc.examples[0].previewKey}
          className="rounded-b-none"
        />

        <CodeBlock
          code={doc.examples[0].code}
          language="tsx"
          className="-mt-px rounded-t-none"
        />
      </section>

      <section id="installation" className="scroll-mt-20 pt-12">
        <Text variant="h2" className="mb-4">
          Installation
        </Text>

        <CodeBlock code={doc.installation.command} language="terminal" />

        {doc.installation.manual?.length ? (
          <div className="mt-6">
            <Text variant="h3" className="mb-3">
              Manual setup
            </Text>

            <ol className="list-decimal space-y-2 pl-6">
              {doc.installation.manual.map((step) => (
                <li key={step} className="text-fg-muted">
                  <Text variant="muted">{step}</Text>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </section>

      <section id="usage" className="scroll-mt-20 pt-12">
        <Text variant="h2" className="mb-4">
          Usage
        </Text>

        <div className="space-y-4">
          <CodeBlock code={doc.usage.importCode} language="tsx" />

          <CodeBlock code={doc.usage.exampleCode} language="tsx" />
        </div>
      </section>

      <section id="examples" className="scroll-mt-20 pt-12">
        <Text variant="h2" className="mb-6">
          Examples
        </Text>

        <div className="space-y-12">
          {doc.examples.map((example) => (
            <section
              key={example.id}
              id={`example-${example.id}`}
              className="scroll-mt-20"
            >
              <Text variant="h3">{example.title}</Text>

              {example.description ? (
                <Text variant="muted" className="mt-2 mb-4">
                  {example.description}
                </Text>
              ) : null}

              <div>
                <ComponentPreview
                  previewKey={example.previewKey}
                  className="rounded-b-none"
                />

                <CodeBlock
                  code={example.code}
                  language="tsx"
                  className="-mt-px rounded-t-none"
                />
              </div>
            </section>
          ))}
        </div>
      </section>

      <section id="api-reference" className="scroll-mt-20 pt-12">
        <Text variant="h2" className="mb-4">
          API Reference
        </Text>

        <div className="overflow-x-auto rounded-lg border border-border">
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
              {doc.props.map((prop) => (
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
                    <Text variant="small">{prop.defaultValue ?? "-"}</Text>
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
    </article>
  );
}
