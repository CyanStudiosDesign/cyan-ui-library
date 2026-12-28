import Link from "next/link";
import { ArrowRight, Code2, Globe, Lock, Radio } from "lucide-react";
import { CodeBlock } from "@/components/blocks/code-block";
import { CodeTabs, type CodeTabItem } from "@/components/blocks/code-tabs";
import { FluidButton } from "@/components/blocks/glass-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HarbourSymbol } from "@/site/harbour/HarbourLogo";
import SdkQuickstart from "./SdkQuickstart";

const jsonCardClass =
  "h-full !rounded-2xl !border-zinc-800 !bg-[#0a0a0c] [&_pre]:!whitespace-pre-wrap [&_pre]:!break-words";

const SDK_CODE_TABS: CodeTabItem[] = [
  {
    value: "auth",
    label: "Auth",
    filename: "auth.ts",
    language: "typescript",
    code: `import { createClient, auth } from '@cyanstudios/sdk';

const cyan = createClient('http://api.shop.localhost');

const session = await auth.signup(cyan, {
  email: 'alex@example.com',
  password: 'secure-password',
});

console.log(session.user.id);`,
    preview: (
      <CodeBlock
        language="json"
        showHeader={false}
        className={jsonCardClass}
        code={`{
  "user": {
    "id": "usr_01J9K4",
    "email": "alex@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
}`}
      />
    ),
  },
  {
    value: "storage",
    label: "Storage",
    filename: "storage.ts",
    language: "typescript",
    code: `import { createClient, storage } from '@cyanstudios/sdk';

const cyan = createClient('http://api.shop.localhost');

const file = await storage.upload(cyan, 'product-media', {
  file: selectedFile,
  visibility: 'public',
});

console.log(file.url);`,
    preview: (
      <CodeBlock
        language="json"
        showHeader={false}
        className={jsonCardClass}
        code={`{
  "id": "fil_08M2P",
  "name": "notebook.webp",
  "visibility": "public",
  "url": "/files/product-media/notebook.webp"
}`}
      />
    ),
  },
  {
    value: "crud",
    label: "CRUD",
    filename: "products.ts",
    language: "typescript",
    code: `import { createClient } from '@cyanstudios/sdk';

const cyan = createClient('http://api.shop.localhost');

const created = await cyan.create('products', {
  name: 'Desk Lamp',
  price: 48,
});

const items = await cyan.list('products', {
  where: { price: { gte: 20 } },
});`,
    preview: (
      <CodeBlock
        language="json"
        showHeader={false}
        className={jsonCardClass}
        code={`[
  {
    "id": "01",
    "name": "Notebook",
    "price": 12
  },
  {
    "id": "02",
    "name": "Desk Lamp",
    "price": 48
  }
]`}
      />
    ),
  },
  {
    value: "realtime",
    label: "Realtime",
    filename: "subscribe.ts",
    language: "typescript",
    code: `import { createClient } from '@cyanstudios/sdk';

const cyan = createClient('http://api.shop.localhost');

const unsubscribe = cyan.subscribe('orders', (event) => {
  console.log(event.action, event.record);
});`,
    preview: (
      <CodeBlock
        language="json"
        showHeader={false}
        className={jsonCardClass}
        code={`{
  "action": "create",
  "record": {
    "id": "ord_492",
    "status": "paid"
  }
}`}
      />
    ),
  },
];

const SDK_FEATURES = [
  {
    icon: Code2,
    title: "Typed from your schema",
    description:
      "Generate TypeScript definitions directly from your Harbour collections for full autocomplete and compile-time checks.",
  },
  {
    icon: Lock,
    title: "Built-in auth & sessions",
    description:
      "Sign up, sign in, refresh tokens, and pass session headers automatically on every request.",
  },
  {
    icon: Radio,
    title: "Realtime subscriptions",
    description:
      "Listen to record creates, updates, and deletes over a single typed subscription API.",
  },
  {
    icon: Globe,
    title: "Runs everywhere",
    description:
      "Zero native dependencies. Works seamlessly in React, Next.js, Node.js, Bun, and edge runtimes.",
  },
] as const;

const SDK_FAQS = [
  {
    id: "sdk-runtime",
    question:
      "Where does @cyanstudios/sdk run and what dependencies does it have?",
    answer:
      "It has zero runtime dependencies, ships both ESM and CommonJS builds with TypeScript declarations, and works in modern browsers as well as Node.js 22+.",
  },
  {
    id: "ts-types",
    question: "How do I get typed collections in TypeScript?",
    answer:
      "Define your collection interfaces and pass a database schema type to createClient<AppSchema>(url). You can also generate types automatically from your Harbour backend using cyan backend types.",
  },
  {
    id: "session-storage",
    question: "Where does the SDK store auth tokens by default?",
    answer:
      "Tokens live in memory by default and clear on page reload. To persist sessions across reloads, subscribe with auth.onChange(cyan, listener) and restore with auth.setSession() or createClient(url, { session }).",
  },
  {
    id: "pagination-limits",
    question: "How many records does list() return at once?",
    answer:
      "list() returns one page as an array (default 50 records, capped at 200 per request) rather than downloading an entire table. Use listPage() or .paginate() for page metadata or cursor pagination.",
  },
] as const;

export default function SdkHomePage() {
  return (
    <div className="min-h-screen bg-canvas text-fg">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-24">
        {/* Center Logo */}
        <div className="mb-6 inline-flex items-center gap-3">
          <HarbourSymbol className="h-11 w-11" />
          <span className="rounded-full border-2 border-fg px-3 py-0.5 text-sm font-semibold tracking-wider text-fg">
            SDK
          </span>
        </div>

        {/* Small Title */}
        <h1 className="m-0 max-w-[24ch] text-balance text-2xl font-medium tracking-tight sm:text-4xl">
          Connect your app with a typed client.
        </h1>

        {/* For Humans / For Agents */}
        <SdkQuickstart />

        {/* Code Tabs */}
        <div className="mt-14 w-full">
          <CodeTabs items={SDK_CODE_TABS} />
        </div>

        {/* Simple Documentation Link */}
        <Link
          href="/sdk/docs"
          className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
        >
          <span>See Documentation</span>
          <ArrowRight className="size-4" />
        </Link>

        {/* SDK Capabilities Section */}
        <section
          aria-labelledby="sdk-capabilities"
          className="mt-24 w-full border-t border-border pt-16 text-left"
        >
          <h2
            id="sdk-capabilities"
            className="text-2xl font-medium tracking-tight text-fg sm:text-3xl"
          >
            Your backend, in your language.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">
            Use familiar TypeScript APIs instead of manually wiring HTTP
            requests.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {SDK_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-canvas p-6"
                >
                  <FluidButton
                    material="clear"
                    size="sm"
                    interaction="static"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="mb-4 !h-10 !w-10 !min-w-10 !rounded-xl !px-0 !text-fg"
                  >
                    <Icon className="size-4" />
                  </FluidButton>
                  <h3 className="text-base font-medium tracking-tight text-fg">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SDK FAQs Section */}
        <section
          aria-labelledby="sdk-faqs"
          className="my-32 w-full border-t pt-32 border-border  text-left"
        >
          <h2
            id="sdk-faqs"
            className="text-2xl font-medium tracking-tight text-fg sm:text-3xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">
            Common questions about Harbour with the SDK.
          </p>

          <Accordion type="single" className="mt-8 w-full">
            {SDK_FAQS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="py-4 text-left text-sm font-medium text-fg sm:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-fg-muted">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-8 flex justify-center">
            <Link
              href="/sdk/faq"
              className="inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <span>See more FAQs</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
