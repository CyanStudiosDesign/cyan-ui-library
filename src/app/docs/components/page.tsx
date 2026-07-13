import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Text } from "@/components/ui/typography/Typography";
import { TemporaryOnThisPage } from "@/module/component-doc/TemporaryOnThisPage";
import { DocsNextLink } from "@/module/docs/components/DocsNextLink";
import { componentDocs } from "@/module/content";

const pageSections = [
  { id: "ui-components", title: "UI Components" },
  { id: "blocks", title: "Blocks" },
  { id: "providers", title: "Providers" },
];

const blockSlugs = new Set(["terminal-code", "footer"]);
const providerSlugs = new Set(["sidebar-provider"]);

const uiComponents = componentDocs.filter(
  (doc) => !blockSlugs.has(doc.slug) && !providerSlugs.has(doc.slug),
);
const blocks = componentDocs.filter((doc) => blockSlugs.has(doc.slug));
const providers = componentDocs.filter((doc) => providerSlugs.has(doc.slug));

export default function ComponentsPage() {
  return (
    <>
      <main className="no-scrollbar h-full min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <article className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Text variant="h1">Components</Text>
            <Text variant="para">
              Browse the installable Cyan UI source. Start with the component
              you need, then copy only that source into your project.
            </Text>
          </header>

          <ComponentGroup
            id="ui-components"
            title="UI Components"
            description="Reusable controls and primitives for product interfaces."
            components={uiComponents}
          />

          <ComponentGroup
            id="blocks"
            title="Blocks"
            description="Larger composed sections for common page and app patterns."
            components={blocks}
          />

          <ComponentGroup
            id="providers"
            title="Providers"
            description="Shared context and state helpers used by other components."
            components={providers}
          />

          <DocsNextLink href="/docs/theming" title="Theming" />
        </article>
      </main>

      <TemporaryOnThisPage sections={pageSections} />
    </>
  );
}

interface ComponentGroupProps {
  id: string;
  title: string;
  description: string;
  components: typeof componentDocs;
}

function ComponentGroup({
  id,
  title,
  description,
  components,
}: ComponentGroupProps) {
  return (
    <section id={id} className="flex scroll-mt-20 flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Text variant="h2">{title}</Text>
        <Text variant="muted">{description}</Text>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {components.map((component) => (
          <Link
            key={component.slug}
            href={`/docs/component/${component.slug}`}
            className="focus-ring-visible group flex min-h-32 flex-col justify-between gap-4 rounded-radius border border-border bg-surface p-4 transition-colors hover:bg-subtle"
          >
            <span className="flex items-start justify-between gap-4">
              <span className="flex flex-col gap-2">
                <Text variant="label">{component.title}</Text>
                <Text variant="small" className="line-clamp-2">
                  {component.description}
                </Text>
              </span>

              <ArrowRight
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg"
              />
            </span>

            <code className="font-mono text-xs text-fg-subtle">
              {component.installation.command}
            </code>
          </Link>
        ))}
      </div>
    </section>
  );
}
