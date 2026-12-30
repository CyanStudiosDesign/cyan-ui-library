import type { Metadata } from "next";
import { FaqPage, type FaqPageData } from "@/site/faq/FaqPage";

export const metadata: Metadata = {
  title: "Harbour Backend FAQ",
  description:
    "Harbour Backend FAQ: learn about the early-stage, open-source Go and PostgreSQL backend, current features, setup with Cyan CLI, APIs, and deployment basics.",
  alternates: {
    canonical: "/harbour/faq",
  },
};

const HARBOUR_FAQ_DATA: FaqPageData = {
  badge: "Harbour Backend · FAQ",
  title: "Harbour Backend Frequently Asked Questions",
  subtitle:
    "Find answers about Harbour Backend, an early-stage self-hosted backend from Cyan Studios. Learn what is currently available, how to set it up, and where to find technical documentation.",
  docsHref: "/harbour/docs",
  docsLabel: "Read Harbour Docs",
  groups: [
    {
      category: "Core Identity",
      items: [
        {
          id: "what-is-harbour",
          question: "What is Harbour Backend?",
          answer:
            "Harbour Backend is an early-stage, open-source backend from Cyan Studios. It is built in Go and works with PostgreSQL, with a local admin dashboard and API features described in the Harbour documentation. It is designed to be self-hosted on infrastructure you control.",
        },
        {
          id: "how-harbour-works",
          question: "How does Harbour Backend work?",
          answer:
            "Cyan CLI creates a Harbour project and installs the matching runtime. You configure the database and project, then start the backend locally. Harbour exposes the currently implemented API and dashboard features; consult the docs for the exact capabilities of the current release.",
        },
        {
          id: "problems-solved",
          question: "What problems does Harbour Backend solve?",
          answer:
            "Harbour is intended to reduce the setup work involved in creating and running a backend by bringing the runtime, project tooling, database configuration, and dashboard together. Because Harbour is still early-stage, review the current docs and test it against your application requirements before relying on it in production.",
        },
        {
          id: "production-suitable",
          question: "Is Harbour Backend suitable for production applications?",
          answer:
            "Harbour is in an early stage of development. It can be installed and run using Cyan CLI, but production readiness depends on your workload and the current release. Review the deployment and security documentation, test thoroughly, and maintain backups before using it for important data.",
        },
        {
          id: "is-harbour-free",
          question: "Is Harbour Backend free?",
          answer:
            "Harbour Backend is open source under the Apache License 2.0. Hosting costs depend on the infrastructure and database you choose; check the project’s current terms and release notes for other costs or requirements.",
        },
        {
          id: "who-should-use-harbour",
          question: "Who should use Harbour Backend?",
          answer:
            "Backend developers, full-stack engineers, indie hackers, and startup founders who want the speed of a Backend-as-a-Service without vendor lock-in or handing core application data to a third-party SaaS.",
        },
        {
          id: "different-from-frameworks",
          question: "What makes Harbour Backend different from traditional backend frameworks?",
          answer:
            "Harbour is a self-hosted Go backend project with its own setup CLI and dashboard. It is still early-stage, so compare its currently released features and extension points with established frameworks before choosing it for a production system.",
        },
      ],
    },
    {
      category: "Backend Architecture & Solutions",
      items: [
        {
          id: "create-backend-app",
          question: "How do I create a backend for my application?",
          answer:
            "Install Cyan CLI, run `cyan create backend my-app`, and follow the setup prompts. Then start it with `cyan backend start my-app`. Setup time depends on your machine and selected database mode; use the output URLs and Harbour docs to continue.",
        },
        {
          id: "setup-without-scratch",
          question: "How do I set up a backend without building everything from scratch?",
          answer:
            "Harbour can provide a starting point for a self-hosted backend. Check the current Harbour documentation for supported database, API, authentication, storage, and extension features, then implement only what your application needs.",
        },
        {
          id: "easiest-saas-backend",
          question: "What is the easiest way to build a backend for a SaaS application?",
          answer:
            "Pair Harbour Backend with `@cyanstudios/sdk`: model your tenant collections in Harbour, configure owner/role policies, and call them from your React or Next.js frontend with full TypeScript autocomplete.",
        },
        {
          id: "create-rest-api",
          question: "How do I create a REST API backend?",
          answer:
            "Every collection you create in Harbour automatically exposes standard REST endpoints for listing, filtering, pagination, creating, updating, and deleting records, alongside GraphQL support.",
        },
        {
          id: "best-backend-tools",
          question: "What are the best backend development tools?",
          answer:
            "Tools that combine strong data integrity with fast iteration—such as PostgreSQL for relational data, Harbour Backend for instant APIs and auth, and typed client SDKs like `@cyanstudios/sdk`.",
        },
        {
          id: "connect-postgresql",
          question: "How do I connect PostgreSQL to a backend?",
          answer:
            "Harbour includes an embedded PostgreSQL mode for zero-config local work, and supports any external PostgreSQL database (RDS, Neon, Supabase Postgres, or self-hosted) by setting `GB_DB_MODE=external` and `GB_EXTERNAL_DSN`.",
        },
        {
          id: "best-startup-backend",
          question: "What is the best backend solution for a startup?",
          answer:
            "Startups need fast initial shipping without future migration pain. Harbour gives you BaaS speed on day one while running on standard PostgreSQL and your own infrastructure as you grow.",
        },
        {
          id: "simplify-backend-dev",
          question: "How can I simplify backend development?",
          answer:
            "Consolidate database, auth, storage, and realtime into a single self-hosted runtime with Harbour instead of gluing together five separate microservices and dashboards.",
        },
        {
          id: "scalable-backend",
          question: "How do I build a scalable backend for a web application?",
          answer:
            "Start with clean relational schemas in PostgreSQL, enforce pagination and indexed queries, offload media to S3-compatible object storage, and run Harbour behind an HTTPS reverse proxy.",
        },
        {
          id: "alternatives-from-scratch",
          question: "What are the alternatives to building a backend from scratch?",
          answer:
            "You can choose hosted BaaS platforms (which introduce vendor lock-in and usage tiers) or self-hosted open-source backends like Harbour, which give you full infrastructure ownership with instant developer ergonomics.",
        },
      ],
    },
    {
      category: "Technical Setup & Deployment",
      items: [
        {
          id: "install-harbour",
          question: "How do I install Harbour Backend?",
          answer:
            "Install Node.js 22 or newer, then install Cyan CLI with `npm install -g cyanstudios@latest`. Run `cyan create backend <project-name>` and follow the setup wizard. Cyan CLI installs the compatible Harbour runtime for supported platforms; see the docs for current platform requirements.",
        },
        {
          id: "create-new-project",
          question: "How do I create a new project with Harbour?",
          answer:
            "Run `cyan create backend my-project`, then `cyan backend start my-project`. Open the printed admin URL to create your administrator account and first collections.",
        },
        {
          id: "configure-database",
          question: "How do I configure a database in Harbour?",
          answer:
            "Choose embedded PostgreSQL during setup for automatic local management, or point `GB_DB_MODE=external` and `GB_EXTERNAL_DSN` in your `.env` file to your managed PostgreSQL connection string.",
        },
        {
          id: "create-manage-endpoints",
          question: "How do I create and manage API endpoints?",
          answer:
            "Use Harbour’s currently released collection and API tools as documented in the Harbour docs. Custom endpoint and extension support can vary by release; check the current extension guide before relying on a specific TypeScript or Go workflow.",
        },
        {
          id: "handle-authentication",
          question: "How does Harbour handle authentication?",
          answer:
            "Harbour separates dashboard administrators from application users. App users authenticate with signed tokens and automatic refresh via `@cyanstudios/sdk`, governed by per-collection public, authenticated, owner, or role policy rules.",
        },
        {
          id: "deploy-harbour",
          question: "How do I deploy a Harbour Backend application?",
          answer:
            "Harbour is early-stage. For a deployment, follow the current Harbour deployment documentation for supported operating systems, database configuration, HTTPS, allowed origins, and security settings. Test backups and recovery before storing production data.",
        },
      ],
    },
  ],
};

export default function HarbourFaqPage() {
  return <FaqPage data={HARBOUR_FAQ_DATA} />;
}
