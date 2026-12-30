import type { Metadata } from "next";
import { FaqPage, type FaqPageData } from "@/site/faq/FaqPage";

export const metadata: Metadata = {
  title: "Harbour SDK FAQ",
  description:
    "Harbour SDK FAQ: install the MIT-licensed TypeScript client, connect an app to Harbour Backend, use authentication and data APIs, and troubleshoot integration.",
  alternates: {
    canonical: "/sdk/faq",
  },
};

const SDK_FAQ_DATA: FaqPageData = {
  badge: "Harbour SDK · FAQ",
  title: "Harbour SDK Frequently Asked Questions",
  subtitle:
    "Learn how to install and use Harbour SDK (`@cyanstudios/sdk`), the MIT-licensed TypeScript and JavaScript client for Harbour Backend. Find setup, authentication, data, and integration guidance for currently released features.",
  docsHref: "/sdk/docs",
  docsLabel: "Read SDK Docs",
  groups: [
    {
      category: "Core Identity",
      items: [
        {
          id: "what-is-harbour-sdk",
          question: "What is Harbour SDK?",
          answer:
            "Harbour SDK (`@cyanstudios/sdk`) is the MIT-licensed TypeScript and JavaScript npm package for connecting an application to Harbour Backend. It provides a client API for the features supported by the current SDK release.",
        },
        {
          id: "what-does-sdk-do",
          question: "What does Harbour SDK do?",
          answer:
            "Harbour SDK provides typed helpers for supported Harbour operations, including client setup and working with backend data and authentication. Check the SDK documentation for the exact methods available in the installed version.",
        },
        {
          id: "how-sdk-works",
          question: "How does Harbour SDK work?",
          answer:
            "Install the package, create a client using your Harbour API origin, and call the SDK helpers documented for your version. The SDK wraps requests to Harbour; use the Harbour SDK docs for configuration and currently supported methods.",
        },
        {
          id: "backend-vs-sdk",
          question: "What is the difference between Harbour Backend and Harbour SDK?",
          answer:
            "Harbour Backend is the early-stage, self-hosted Go and PostgreSQL server. Harbour SDK (`@cyanstudios/sdk`) is the MIT-licensed npm client package that lets JavaScript or TypeScript applications communicate with the backend.",
        },
        {
          id: "sdk-languages",
          question: "Which programming languages does Harbour SDK support?",
          answer:
            "Harbour SDK is an npm package for TypeScript and JavaScript projects. Other languages can integrate only through Harbour Backend APIs that are currently released and documented; check the API reference for supported endpoints.",
        },
        {
          id: "is-sdk-free",
          question: "Is Harbour SDK free to use?",
          answer:
            "Harbour SDK is open source under the MIT License. You can review the license in its source repository; hosting or operating Harbour Backend may involve separate infrastructure costs.",
        },
        {
          id: "who-should-use-sdk",
          question: "Who should use Harbour SDK?",
          answer:
            "Frontend, full-stack, and Node.js developers building applications on Harbour Backend who want end-to-end TypeScript safety and clean auth/realtime ergonomics.",
        },
      ],
    },
    {
      category: "Integration & Usage",
      items: [
        {
          id: "install-harbour-sdk",
          question: "How do I install Harbour SDK?",
          answer:
            "Install Harbour SDK from npm with `npm install @cyanstudios/sdk`. You can also use your project’s package manager, such as `pnpm add @cyanstudios/sdk` or `bun add @cyanstudios/sdk`.",
        },
        {
          id: "integrate-harbour-sdk",
          question: "How do I integrate Harbour SDK into my application?",
          answer:
            "Install `@cyanstudios/sdk`, then follow the SDK quickstart to create a client using your Harbour API origin. Keep the URL in your app’s environment configuration and import only helpers available in the current SDK release.",
        },
        {
          id: "connect-to-harbour-backend",
          question: "How do I connect my application to Harbour Backend?",
          answer:
            "Pass your Harbour server URL to `createClient(url)` and ensure your frontend origin (such as `http://localhost:3000`) is listed in Harbour's `GB_ALLOWED_ORIGINS` setting.",
        },
        {
          id: "authenticate-with-sdk",
          question: "How do I authenticate using Harbour SDK?",
          answer:
            "Use the authentication methods documented for your installed `@cyanstudios/sdk` version. The SDK reference includes the supported sign-up, sign-in, and session APIs; configure Harbour’s allowed frontend origins as required.",
        },
        {
          id: "make-api-requests",
          question: "How do I make API requests using Harbour SDK?",
          answer:
            "Use the typed collection query builder (`list()`, `listPage()`, `get()`, `create()`, `update()`, `delete()`) to query and mutate records without hand-writing `fetch` boilerplate.",
        },
        {
          id: "manage-application-data",
          question: "How do I manage application data using Harbour SDK?",
          answer:
            "Use the SDK’s documented data methods to work with your Harbour application. Cyan CLI also provides `cyan backend types` for generating TypeScript types from a Harbour schema. Verify availability of any storage or realtime methods in the current SDK docs.",
        },
        {
          id: "handle-errors-sdk",
          question: "How do I handle errors using Harbour SDK?",
          answer:
            "Wrap SDK calls in `try / catch` and inspect the structured error status and message returned by Harbour (such as `401` for unauthenticated requests or `403` for policy rejections). In SSR, create one `createClient()` instance per request.",
        },
        {
          id: "configure-harbour-sdk",
          question: "How do I configure Harbour SDK?",
          answer:
            "Pass options as the second argument to `createClient(url, { session, ... })` to supply an initial session or custom client settings, and subscribe to auth state changes with `auth.onChange()`.",
        },
      ],
    },
    {
      category: "Developer Concepts & Docs",
      items: [
        {
          id: "benefits-of-sdk",
          question: "What are the benefits of using an SDK?",
          answer:
            "An SDK eliminates repetitive HTTP, header, and token-refresh boilerplate, catches schema mismatches at compile time with TypeScript, and handles edge cases like concurrent token refreshes and SSE reconnection.",
        },
        {
          id: "sdk-vs-api",
          question: "What is the difference between an SDK and an API?",
          answer:
            "An API (like Harbour's REST and GraphQL endpoints) is the network contract exposed by the server. An SDK (like `@cyanstudios/sdk`) is a language-specific library that wraps that API into typed, ergonomic functions.",
        },
        {
          id: "integrate-backend-sdk-web",
          question: "How do I integrate a backend SDK into a web application?",
          answer:
            "Install `@cyanstudios/sdk`, initialize `createClient()` with your backend URL, persist auth sessions on the client (or per-request in SSR), and use collection queries and `subscribe()` in your components or hooks.",
        },
        {
          id: "get-started-sdk",
          question: "How do I get started with Harbour SDK?",
          answer:
            "Start a local Harbour backend with `cyan create backend my-app`, install `@cyanstudios/sdk` in your frontend, and follow the quickstart in `/sdk/docs`.",
        },
        {
          id: "where-sdk-docs",
          question: "Where can I find Harbour SDK documentation?",
          answer:
            "The Harbour SDK documentation at `/sdk/docs` includes installation instructions, client setup, authentication guidance, and references for methods supported by the current release.",
        },
      ],
    },
  ],
};

export default function SdkFaqPage() {
  return <FaqPage data={SDK_FAQ_DATA} />;
}
