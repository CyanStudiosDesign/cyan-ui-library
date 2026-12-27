import { FaqPage, type FaqPageData } from "@/site/faq/FaqPage";

const HARBOUR_FAQ_DATA: FaqPageData = {
  badge: "Harbour Backend · FAQ",
  title: "Harbour Frequently Asked Questions",
  subtitle:
    "Common questions about Harbour's self-hosted Go runtime, PostgreSQL modes, permissions, extensions, and production hosting.",
  docsHref: "/harbour/docs",
  docsLabel: "Read Harbour Docs",
  groups: [
    {
      category: "Runtime & Database",
      items: [
        {
          id: "what-is-harbour",
          question: "What is Harbour and do I need Docker to run it?",
          answer:
            "Harbour is a self-hosted Go and PostgreSQL application backend with an embedded Svelte admin dashboard. You do not need Docker—the Cyan CLI downloads native binaries for macOS, Linux, or Windows and can manage an embedded PostgreSQL runtime automatically.",
        },
        {
          id: "embedded-vs-external",
          question: "When should I use embedded vs external PostgreSQL?",
          answer:
            "Embedded mode is ideal for local development, prototypes, and single-server deployments where zero setup matters. Use external mode (GB_DB_MODE=external with GB_EXTERNAL_DSN) when connecting to a managed PostgreSQL provider like RDS, Neon, or Cloud SQL.",
        },
        {
          id: "single-node",
          question: "Can Harbour scale across multiple backend instances?",
          answer:
            "Harbour is designed for a single-node / primary-instance architecture. Embedded PostgreSQL, local file uploads, and in-process SSE realtime streams assume a single running server process per project.",
        },
      ],
    },
    {
      category: "Security & Access",
      items: [
        {
          id: "admin-vs-user",
          question: "What is the difference between administrators and app users?",
          answer:
            "Dashboard administrators manage schemas, collections, policies, and system settings. Application users sign up and sign in through the @cyanstudios/sdk and can never access the admin dashboard.",
        },
        {
          id: "default-permissions",
          question: "Why am I getting 401 or 403 on a new collection?",
          answer:
            "By default, unspecified collection operations require an administrator. Open the collection in the Harbour dashboard and set explicit public, authenticated, owner, or role policy rules for read, create, update, and delete.",
        },
        {
          id: "cors-origins",
          question: "How do I fix CORS errors from my frontend?",
          answer:
            "Add your exact frontend origin (scheme, host, and port, such as http://localhost:3000) to GB_ALLOWED_ORIGINS in your backend's .env file or via `cyan backend env set GB_ALLOWED_ORIGINS ...`, then restart Harbour.",
        },
      ],
    },
    {
      category: "Hosting, Backups & Extensions",
      items: [
        {
          id: "production-proxy",
          question: "How should I host Harbour in production?",
          answer:
            "Run Harbour behind a reverse proxy (Caddy, Nginx, or a cloud load balancer) that terminates HTTPS, set GB_COOKIE_SECURE=true and GB_TRUST_PROXY_HEADERS=true, and pair it with external PostgreSQL and S3-compatible object storage.",
        },
        {
          id: "backups-upgrades",
          question: "How do backups and upgrades work?",
          answer:
            "`cyan backend backup` snapshots your database, local uploads, config, signing keys, and runtime binaries. `cyan backend upgrade` automatically creates a pre-upgrade backup, applies database migrations, and swaps the runtime.",
        },
        {
          id: "custom-code",
          question: "How do I add custom routes, hooks, or background jobs?",
          answer:
            "Run `cyan backend extensions init` and `cyan backend dev` to write TypeScript routes, CRUD/auth hooks, and durable jobs in functions/, hooks/, and jobs/. For deeper native integrations, you can also compile custom Go entrypoints using pkg/backend, pkg/extensions, pkg/hooks, and pkg/jobs.",
        },
      ],
    },
  ],
};

export default function HarbourFaqPage() {
  return <FaqPage data={HARBOUR_FAQ_DATA} />;
}
