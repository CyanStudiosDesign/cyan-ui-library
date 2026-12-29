"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal } from "lucide-react";
import { CodeBlock } from "@/components/blocks/code-block";
import { CommandTabs } from "@/components/blocks/command-tabs";
import { useTheme } from "@/components/providers/theme";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";

type SidebarGroup = {
  heading: string;
  items: { id: string; label: string }[];
};

const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    heading: "Start here",
    items: [
      { id: "install", label: "Install" },
      { id: "create-client", label: "Create a client" },
      { id: "graphql", label: "GraphQL" },
      { id: "authentication", label: "Authentication" },
      { id: "crud", label: "CRUD" },
    ],
  },
  {
    heading: "Queries & Data",
    items: [
      { id: "query-builder", label: "Query builder" },
      { id: "relationships", label: "Relationships" },
      { id: "upsert-keyed", label: "Upsert & keyed records" },
      { id: "file-storage", label: "File storage" },
    ],
  },
  {
    heading: "Advanced",
    items: [
      { id: "realtime", label: "Realtime" },
      { id: "custom-routes", label: "Custom routes" },
      { id: "typescript", label: "TypeScript" },
      { id: "errors-options", label: "Errors & options" },
    ],
  },
];

const ALL_SECTION_IDS = SIDEBAR_GROUPS.flatMap((g) => g.items.map((i) => i.id));

export default function SdkDocsPage() {
  const { theme } = useTheme();
  const [activeId, setActiveId] = useState<string>(ALL_SECTION_IDS[0]);
  const scrollLockRef = useRef<{ id: string; until: number } | null>(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const lock = scrollLockRef.current;
      if (lock) {
        const targetEl = document.getElementById(lock.id);
        const top = targetEl?.getBoundingClientRect().top ?? 0;
        if (performance.now() < lock.until && Math.abs(top - 96) > 8) {
          return;
        }
        scrollLockRef.current = null;
      }

      const boundary = 120;
      const entries = ALL_SECTION_IDS.flatMap((id) => {
        const el = document.getElementById(id);
        return el ? [{ id, top: el.getBoundingClientRect().top }] : [];
      });

      let current = entries[0];
      for (const entry of entries) {
        if (entry.top <= boundary) current = entry;
      }

      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4
      ) {
        current = entries.at(-1) ?? current;
      }

      if (current) {
        setActiveId(current.id);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    playSound("tick", { volume: 0.35 });
    scrollLockRef.current = { id, until: performance.now() + 900 };
    setActiveId(id);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 pb-32 pt-36 md:grid-cols-[1fr_3fr] lg:gap-16">
        {/* Sticky Left Sidebar */}
        <aside className="hidden md:block">
          <nav
            aria-label="SDK documentation"
            className="sticky top-36 flex h-[calc(100vh-9rem)] flex-col gap-7 overflow-y-auto overscroll-contain pb-10 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SIDEBAR_GROUPS.map((group) => (
              <div key={group.heading} className="flex flex-col gap-1">
                <span className="px-0 pb-1.5 text-sm font-semibold text-fg">
                  {group.heading}
                </span>

                {group.items.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "flex w-full items-center rounded-xl border-l-2 py-2 pl-4 pr-3 text-left text-sm transition-all duration-150 cursor-pointer",
                        isActive
                          ? "border-fg bg-subtle font-medium text-fg"
                          : "border-transparent font-normal text-fg-muted hover:bg-surface hover:text-fg",
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Documentation Content */}
        <main className="min-w-0">
          <header className="mb-12 flex flex-col gap-3">
            <Text
              variant="overline"
              className="text-xs font-medium tracking-normal text-fg-muted normal-case"
            >
              Package: @cyanstudios/sdk
            </Text>
            <Text
              variant="h1"
              className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
            >
              Harbour SDK for Frontend Applications
            </Text>
            <Text
              variant="lead"
              className="mt-1 max-w-2xl text-base font-light leading-relaxed text-fg-muted"
            >
              Typed client for authentication, records, query building,
              relationships, file storage, realtime subscriptions, and custom
              routes.
            </Text>
          </header>

          {/* Install */}
          <section id="install" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Install
            </Text>
            <CommandTabs
              className="max-w-none bg-[#0a0a0c]"
              items={[
                {
                  value: "npm",
                  label: "npm",
                  icon: <Terminal className="size-3.5 text-fg" />,
                  command: "npm install @cyanstudios/sdk",
                },
              ]}
            />
          </section>

          {/* Create a client */}
          <section id="create-client" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Create a client
            </Text>
            <CodeBlock
              language="typescript"
              filename="client.ts"
              showLineNumbers={false}
              code={`import { createClient } from '@cyanstudios/sdk';
import { auth } from '@cyanstudios/sdk/auth';
import { storage } from '@cyanstudios/sdk/storage';

const cyan = createClient('http://localhost:3000');`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              The client keeps the current session in memory, sends bearer
              tokens, refreshes access tokens automatically, enforces request
              timeouts, and exposes typed errors.
            </p>
          </section>

          {/* GraphQL */}
          <section id="graphql" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              GraphQL
            </Text>
            <p className="mb-4 text-sm font-light leading-relaxed text-fg-muted">
              Use the GraphQL client from an external frontend application after enabling GraphQL
              and exposing a collection in <code className="font-mono text-fg">.harbour/config.yaml</code>.
            </p>
            <CodeBlock
              language="typescript"
              filename="graphql.ts"
              showLineNumbers={false}
              code={`import { createGraphQLClient } from '@cyanstudios/sdk';

const graphql = createGraphQLClient({
  url: 'https://api.example.com/graphql',
  token: accessToken // optional for public collections
});

const result = await graphql.query<{
  notes: Array<{ id: string; title: string; created_at: string }>;
}>(\`
  query Notes {
    notes {
      id
      title
      created_at
    }
  }
\`);

console.log(result.notes);`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              The SDK sends a JSON POST request and includes a bearer token when provided. GraphQL
              uses the same collection permissions as REST, so enabling a collection in YAML does
              not bypass its Harbour read policy. The current GraphQL transport supports read
              queries; use the regular client for CRUD mutations until GraphQL mutations are added.
            </p>
            <CodeBlock
              language="yaml"
              filename=".harbour/config.yaml"
              showLineNumbers={false}
              code={`version: 1
api:
  graphql:
    enabled: true
    path: /graphql
  collections:
    notes:
      graphql: true
      fields: [id, title, created_at]`}
            />
          </section>

          {/* Authentication */}
          <section id="authentication" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Authentication
            </Text>
            <CodeBlock
              language="typescript"
              filename="auth.ts"
              showLineNumbers={false}
              code={`await auth.signup(cyan, {
  email: 'alex@example.com',
  password: 'secure-password'
});

await auth.signin(cyan, 'alex@example.com', 'secure-password');
const user = await auth.user(cyan);
await auth.signout(cyan);
await auth.signoutAll(cyan);`}
            />
            <p className="mt-4 mb-2 text-sm font-light text-fg-muted">
              Other helpers include:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm font-light text-fg-muted">
              <li><code className="font-mono text-fg">auth.refresh(cyan)</code></li>
              <li><code className="font-mono text-fg">auth.getSession(cyan)</code></li>
              <li><code className="font-mono text-fg">auth.setSession(cyan, session)</code></li>
              <li><code className="font-mono text-fg">auth.onChange(cyan, listener)</code></li>
              <li><code className="font-mono text-fg">auth.memberships(cyan)</code></li>
              <li><code className="font-mono text-fg">auth.requestMagicLink(cyan, email, redirectTo)</code></li>
              <li><code className="font-mono text-fg">auth.confirmMagicLink(cyan, token)</code></li>
              <li>Google and GitHub OAuth preparation and exchange helpers</li>
            </ul>
          </section>

          {/* CRUD */}
          <section id="crud" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              CRUD
            </Text>
            <CodeBlock
              language="typescript"
              filename="crud.ts"
              showLineNumbers={false}
              code={`const products = await cyan.list('products');
const product = await cyan.get('products', '1');

const created = await cyan.create('products', {
  name: 'T-Shirt',
  price: 999
});

await cyan.update('products', created.id, { price: 1199 });
await cyan.delete('products', created.id);`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              Bulk operations are available through{" "}
              <code className="font-mono text-fg">createMany</code>,{" "}
              <code className="font-mono text-fg">getMany</code>,{" "}
              <code className="font-mono text-fg">updateMany</code>, and{" "}
              <code className="font-mono text-fg">deleteMany</code>.
            </p>
          </section>

          {/* Query builder */}
          <section id="query-builder" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Query builder
            </Text>
            <CodeBlock
              language="typescript"
              filename="query-builder.ts"
              showLineNumbers={false}
              code={`const result = await cyan
  .from('products')
  .select(['id', 'name', 'price'])
  .expand('category')
  .where('price', 'gte', 500)
  .orderBy('name', 'desc')
  .paginate({ limit: 25 });`}
            />
            <p className="mt-4 mb-2 text-sm font-light text-fg-muted">
              The builder supports:
            </p>
            <ul className="mb-5 list-disc space-y-1 pl-5 text-sm font-light text-fg-muted">
              <li>Field selection</li>
              <li>Relationship expansion</li>
              <li><code className="font-mono text-fg">where</code> comparisons</li>
              <li><code className="font-mono text-fg">and</code> and <code className="font-mono text-fg">or</code> filters</li>
              <li>Sorting</li>
              <li>Cursor pagination &amp; Page pagination</li>
              <li><code className="font-mono text-fg">list()</code> for an unwrapped list</li>
              <li><code className="font-mono text-fg">get(id)</code> for one record</li>
            </ul>
            <p className="mb-3 text-sm font-light text-fg-muted">
              The lower-level equivalent is:
            </p>
            <CodeBlock
              language="typescript"
              filename="list-options.ts"
              showLineNumbers={false}
              code={`await cyan.list('products', {
  select: ['id', 'name'],
  expand: ['category'],
  filter: { price: { gte: 500 } },
  sort: '-name',
  perPage: 25
});`}
            />
          </section>

          {/* Relationships */}
          <section id="relationships" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Relationships
            </Text>
            <CodeBlock
              language="typescript"
              filename="relationships.ts"
              showLineNumbers={false}
              code={`await cyan.connect('projects', projectId, 'members', [userId]);
await cyan.disconnect('projects', projectId, 'members', [userId]);`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              Nested relationship writes are supported with{" "}
              <code className="font-mono text-fg">$relations</code>,
              including connect, disconnect, create, update, and delete
              operations.
            </p>
          </section>

          {/* Upsert and keyed records */}
          <section id="upsert-keyed" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Upsert and keyed records
            </Text>
            <CodeBlock
              language="typescript"
              filename="keyed.ts"
              showLineNumbers={false}
              code={`await cyan.upsert('products', { sku: 'TS-01', name: 'T-Shirt' }, {
  onConflict: ['sku']
});

await cyan.getByKey('products', { sku: 'TS-01' });
await cyan.updateByKey('products', { sku: 'TS-01' }, { price: 1200 });
await cyan.deleteByKey('products', { sku: 'TS-01' });`}
            />
          </section>

          {/* File storage */}
          <section id="file-storage" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              File storage
            </Text>
            <CodeBlock
              language="typescript"
              filename="storage.ts"
              showLineNumbers={false}
              code={`const file = await storage.upload(cyan, imageFile, {
  collection: 'profiles',
  recordId: userId,
  field: 'avatar'
});

const url = storage.url(cyan, file);
const blob = await storage.download(cyan, file);
await storage.delete(cyan, file);`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              Bucket storage is also available through{" "}
              <code className="font-mono text-fg">
                storage.bucket(cyan, bucketName)
              </code>{" "}
              with upload, list, download, delete, and signed URL helpers.
            </p>
          </section>

          {/* Realtime */}
          <section id="realtime" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Realtime
            </Text>
            <CodeBlock
              language="typescript"
              filename="realtime.ts"
              showLineNumbers={false}
              code={`const unsubscribe = cyan.subscribe('products', (event) => {
  console.log(event.type, event.record);
}, { onError: console.error });

unsubscribe();`}
            />
          </section>

          {/* Custom routes */}
          <section id="custom-routes" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Custom routes
            </Text>
            <CodeBlock
              language="typescript"
              filename="custom-routes.ts"
              showLineNumbers={false}
              code={`const report = await cyan.request('/api/custom/project/reports/products', {
  query: { limit: 25 }
});`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              <code className="font-mono text-fg">request()</code>{" "}
              supports custom paths, HTTP methods, JSON bodies, headers, abort
              signals, timeouts, text responses, and blob responses.
            </p>
          </section>

          {/* TypeScript */}
          <section id="typescript" className="mb-14 scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              TypeScript
            </Text>
            <p className="mb-4 text-sm font-light leading-relaxed text-fg-muted">
              Define a schema type and pass it to{" "}
              <code className="font-mono text-fg">createClient</code>:
            </p>
            <CodeBlock
              language="typescript"
              filename="schema.ts"
              showLineNumbers={false}
              code={`type Product = { id: number; name: string; price: number };
type AppSchema = { products: Product };

const cyan = createClient<AppSchema>('http://localhost:3000');
const products = await cyan.list('products');`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              The backend schema can later be used to generate these types
              automatically.
            </p>
          </section>

          {/* Errors and options */}
          <section id="errors-options" className="scroll-mt-36">
            <Text
              variant="h2"
              className="mb-3 text-xl font-medium tracking-tight text-fg"
            >
              Errors and options
            </Text>
            <CodeBlock
              language="typescript"
              filename="errors.ts"
              showLineNumbers={false}
              code={`import { CyanError } from '@cyanstudios/sdk';

try {
  await cyan.get('products', '1');
} catch (error) {
  if (error instanceof CyanError) {
    console.log(error.status, error.message, error.data);
  }
}`}
            />
            <p className="mt-4 text-sm font-light leading-relaxed text-fg-muted">
              Client options include <code className="font-mono text-fg">timeout</code>, custom{" "}
              <code className="font-mono text-fg">fetch</code>, default
              headers, an initial session, and{" "}
              <code className="font-mono text-fg">autoRefresh</code>.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
