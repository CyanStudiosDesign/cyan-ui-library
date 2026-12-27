import { FaqPage, type FaqPageData } from "@/site/faq/FaqPage";

const SDK_FAQ_DATA: FaqPageData = {
  badge: "Client SDK · FAQ",
  title: "SDK Frequently Asked Questions",
  subtitle:
    "Answers for `@cyanstudios/sdk` authentication, query builder, relationships, file storage, realtime subscriptions, and TypeScript usage.",
  docsHref: "/sdk/docs",
  docsLabel: "Read SDK Docs",
  groups: [
    {
      category: "Setup & TypeScript",
      items: [
        {
          id: "sdk-runtime",
          question: "Where does @cyanstudios/sdk run and what dependencies does it have?",
          answer:
            "It has zero runtime dependencies, ships both ESM and CommonJS builds with TypeScript declarations, and works in modern browsers as well as Node.js 22+.",
        },
        {
          id: "does-sdk-install-backend",
          question: "Does installing the SDK install or start Harbour?",
          answer:
            "No. `@cyanstudios/sdk` is purely the application client. Use the `cyanstudios` CLI (`cyan create backend`) to install and run your Harbour backend.",
        },
        {
          id: "ts-types",
          question: "How do I get typed collections in TypeScript?",
          answer:
            "Define your collection interfaces and pass a database schema type to `createClient<AppSchema>(url)`. You can also generate types automatically from your Harbour backend using `cyan backend types`.",
        },
      ],
    },
    {
      category: "Auth & Sessions",
      items: [
        {
          id: "session-storage",
          question: "Where does the SDK store auth tokens by default?",
          answer:
            "Tokens live in memory by default and clear on page reload. To persist sessions across reloads, subscribe with `auth.onChange(cyan, listener)` and restore with `auth.setSession()` or `createClient(url, { session })`.",
        },
        {
          id: "ssr-usage",
          question: "Can I share a single signed-in client in Next.js SSR?",
          answer:
            "Never share a signed-in singleton across users on the server. Create one `createClient()` instance per request in SSR environments.",
        },
        {
          id: "token-refresh",
          question: "How does automatic token refresh work?",
          answer:
            "Expiring access tokens are refreshed automatically before requests, with concurrent refreshes serialized within that client instance. If a refresh fails, the local session is cleared so you can prompt the user to sign in again.",
        },
      ],
    },
    {
      category: "Queries, Storage & Realtime",
      items: [
        {
          id: "pagination-limits",
          question: "How many records does list() return at once?",
          answer:
            "`list()` returns one page as an array (default 50 records, capped at 200 per request) rather than downloading an entire table. Use `listPage()` or `.paginate()` for page metadata or cursor pagination.",
        },
        {
          id: "file-urls",
          question: "Why doesn't storage.url() work for private files?",
          answer:
            "`storage.url()` returns a direct URL without embedding bearer tokens, so it only works unauthenticated for public files. For protected files, use `storage.download()` (which sends bearer auth) or `assets.signedUrl(id, ttlSeconds)` for bucket objects.",
        },
        {
          id: "realtime-resync",
          question: "How should I handle `resync` events in cyan.subscribe()?",
          answer:
            "Realtime streams committed changes and reconnects with backoff. Whenever you receive a `resync` event (on initial connect or periodic permission refresh), refetch your snapshot with `cyan.list()` to stay in sync.",
        },
      ],
    },
  ],
};

export default function SdkFaqPage() {
  return <FaqPage data={SDK_FAQ_DATA} />;
}
