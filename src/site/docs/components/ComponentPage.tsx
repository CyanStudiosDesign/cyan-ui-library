import type { ComponentDoc } from "@/registry/types";
import type { ReactNode } from "react";
import { Text } from "@/components/ui/typography";
import { CodeBlock } from "./CodeBlock";
import { ComponentPreview } from "./ComponentPreview";
import { CompositionTree } from "./CompositionTree";
import { InstallationSection } from "./InstallationSection";
import { PropsTable } from "./PropsTable";
import type { InstallationData } from "./installation-files";
import { PreviewCodeTabs } from "./PreviewCodeTabs";

interface ComponentPageProps {
  doc: ComponentDoc;
  playground?: ReactNode;
  installation?: InstallationData;
}

function formatBreakableType(type: string): ReactNode {
  const tokens = type.split(/(?=<)|(?<=\.)|(?<=\| )|(?<=, )/);
  return tokens.map((token, index) => (
    <span key={index}>
      {index > 0 ? <wbr /> : null}
      {token}
    </span>
  ));
}

export function ComponentPage({ doc, playground, installation }: ComponentPageProps) {
  const primaryExample = doc.examples[0];
  const bottomExamples = doc.examples.slice(1);
  const examplesSection = bottomExamples.length > 0 ? (
    <div id="examples" className="flex scroll-mt-20 flex-col gap-6">
      <Text variant="h2">Examples</Text>

      <div className="flex flex-col gap-12">
        {bottomExamples.map((example) => (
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
            <PreviewCodeTabs
              title={example.title}
              preview={<ComponentPreview previewKey={example.previewKey} />}
              code={example.code}
            />
          </div>
        ))}
      </div>
    </div>
  ) : null;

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
            <PreviewCodeTabs
              title={doc.title}
              preview={<ComponentPreview previewKey={primaryExample.previewKey} />}
              code={primaryExample.code}
            />
          </div>
        ) : null}

        <div id="installation" className="flex scroll-mt-20 flex-col gap-4">
          <Text variant="h2">Installation</Text>

          <InstallationSection
            cliCommand={doc.installation.command ?? `cyan ui ${doc.slug}`}
            files={installation?.files ?? []}
            packages={installation?.packages}
            manualSteps={doc.installation.manual}
          />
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

        <div id="api-reference" className="flex scroll-mt-20 flex-col gap-4">
          <Text variant="h2">Props</Text>

          <PropsTable props={doc.props} />
        </div>

        {examplesSection}
      </div>
    </article>
  );
}
