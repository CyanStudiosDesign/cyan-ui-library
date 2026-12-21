import type { ComponentDoc } from "@/registry/types";
import type { ReactNode } from "react";
import { Text } from "@/components/ui/typography";
import { CodeBlock } from "./CodeBlock";
import { ComponentPreview } from "./ComponentPreview";
import { CompositionTree } from "./CompositionTree";

interface ComponentPageProps {
  doc: ComponentDoc;
  playground?: ReactNode;
}

export function ComponentPage({ doc, playground }: ComponentPageProps) {
  const primaryExample = doc.examples[0];

  return (
    <article className="flex min-w-0 flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Text variant="h1">{doc.title}</Text>
        <Text variant="muted">{doc.description}</Text>
      </header>
      <div className="flex flex-col gap-12">
        {playground ? (
          <div id="preview" className="scroll-mt-20">
            {playground}
          </div>
        ) : primaryExample ? (
          <div id="preview" className="scroll-mt-20">
            <ComponentPreview
              previewKey={primaryExample.previewKey}
              className="rounded-b-none"
            />

            <CodeBlock
              code={primaryExample.code}
              language="tsx"
              className="-mt-px rounded-t-none"
            />
          </div>
        ) : null}

        <div id="installation" className="flex scroll-mt-20 flex-col gap-4">
          <Text variant="h2">Installation</Text>

          {doc.installation.command ? (
            <CodeBlock code={doc.installation.command} language="terminal" />
          ) : null}

          {doc.installation.manual?.length ? (
            <div className="flex flex-col gap-3">
              <Text variant="h3">Manual setup</Text>

              <ol className="flex list-decimal flex-col gap-2 pl-6">
                {doc.installation.manual.map((step) => (
                  <li key={step} className="text-fg-muted">
                    <Text variant="muted">{step}</Text>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>

        <div id="usage" className="flex scroll-mt-20 flex-col gap-4">
          <Text variant="h2">Usage</Text>

          <CodeBlock code={doc.usage.importCode} language="tsx" />

          <CodeBlock code={doc.usage.exampleCode} language="tsx" />
        </div>

        {doc.composition ? (
          <div id="composition" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">Composition</Text>

            <Text variant="muted">
              Use this composition to build{" "}
              <span className="font-semibold">{doc.title}</span>.
            </Text>

            <div className="rounded-lg border border-border p-6 bg-surface bg-muted/20">
              <CompositionTree node={doc.composition} />
            </div>
          </div>
        ) : null}

        {!playground && doc.examples.length > 0 ? (
          <div id="examples" className="flex scroll-mt-20 flex-col gap-6">
            <Text variant="h2">Examples</Text>

            <div className="flex flex-col gap-12">
              {doc.examples.map((example) => (
                <div
                  key={example.id}
                  id={`example-${example.id}`}
                  className="flex scroll-mt-20 flex-col gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <Text variant="h3">{example.title}</Text>
                    {example.description ? (
                      <Text variant="muted">{example.description}</Text>
                    ) : null}
                  </div>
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
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div id="api-reference" className="flex scroll-mt-20 flex-col gap-4">
          <Text variant="h2">API Reference</Text>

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
        </div>
      </div>
    </article>
  );
}
