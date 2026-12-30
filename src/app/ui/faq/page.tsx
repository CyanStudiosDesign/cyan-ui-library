import type { Metadata } from "next";
import { FaqPage, type FaqPageData } from "@/site/faq/FaqPage";

export const metadata: Metadata = {
  title: "Cyan UI Library FAQ",
  description:
    "Cyan UI FAQ: explore 96+ MIT-licensed React components, add components with Cyan CLI, customize Tailwind CSS source, and learn about framework support.",
  alternates: {
    canonical: "/ui/faq",
  },
};

const UI_FAQ_DATA: FaqPageData = {
  badge: "UI Library · FAQ",
  title: "Cyan UI Frequently Asked Questions",
  subtitle:
    "Find answers about Cyan UI Library, an open-source collection of 96+ React components under the MIT License. Learn how to install, customize, and use its source-owned components with Cyan CLI.",
  docsHref: "/ui/docs",
  docsLabel: "Read UI Docs",
  groups: [
    {
      category: "Core Identity",
      items: [
        {
          id: "what-is-cyan-ui",
          question: "What is Cyan UI?",
          answer:
            "Cyan UI is an open-source React component library with 96+ components under the MIT License. Components are added as source files to your project with Cyan CLI, so developers can inspect and customize them.",
        },
        {
          id: "what-components-included",
          question: "What components are included in Cyan UI?",
          answer:
            "Cyan UI includes 96+ released React components across interface primitives, buttons, navigation, interactive blocks, charts, text effects, and backgrounds. Browse the component catalog for the current list and availability.",
        },
        {
          id: "is-cyan-ui-free",
          question: "Is Cyan UI free to use?",
          answer:
            "Yes. Cyan UI is open source under the MIT License. Review the license in the repository for the terms governing personal and commercial use.",
        },
        {
          id: "is-cyan-ui-open-source",
          question: "Is Cyan UI an open-source component library?",
          answer:
            "Yes. Cyan UI Library is open source under the MIT License, including its component source. The repository contains the current license and source code.",
        },
        {
          id: "frameworks-supported",
          question: "What frameworks does Cyan UI support?",
          answer:
            "Cyan UI components are built for React and use TypeScript and Tailwind CSS. They can be used in React-based projects; check each component’s documentation for dependencies and framework-specific setup.",
        },
        {
          id: "different-from-shadcn",
          question: "How is Cyan UI different from shadcn/ui?",
          answer:
            "Cyan UI and shadcn/ui both offer a source-owned approach: component code is added to your project for inspection and customization. Cyan UI provides its own collection of 96+ React components; compare the catalogs and component requirements to choose what fits your project.",
        },
        {
          id: "who-should-use-cyan-ui",
          question: "Who should use Cyan UI?",
          answer:
            "React developers, frontend engineers, design-minded founders, and indie hackers who want expressive, high-craft interfaces without building animations, shaders, and accessible primitives from scratch.",
        },
      ],
    },
    {
      category: "React UI & Comparison",
      items: [
        {
          id: "best-react-component-libraries",
          question: "What are the best React component libraries?",
          answer:
            "React teams often compare component libraries by framework compatibility, accessibility, customization, maintenance, and license. Cyan UI is an MIT-licensed, source-owned React library with 96+ components; evaluate its current catalog against your project needs.",
        },
        {
          id: "best-ui-libraries-react",
          question: "What are the best UI libraries for React?",
          answer:
            "Cyan UI is a React component library for developers who want to add editable component source to their own codebase. Its 96+ component catalog includes interface elements, interactive blocks, charts, text effects, and backgrounds.",
        },
        {
          id: "best-animated-react-components",
          question: "What are the best animated React components?",
          answer:
            "Cyan UI’s current catalog includes animated React components and interactive visual effects. Review each component’s demo and documentation for its behavior, dependencies, and implementation details before adding it to a production app.",
        },
        {
          id: "where-beautiful-react-components",
          question: "Where can I find beautiful React UI components?",
          answer:
            "Browse the interactive component catalog at `/ui/components` or application kits at `/ui/kit` to preview and copy any component into your project.",
        },
        {
          id: "best-chart-libraries-react",
          question: "What are the best chart libraries for React?",
          answer:
            "Cyan UI includes chart components in its React catalog. Open the chart demos and component documentation to see supported chart types, data props, dependencies, and styling options.",
        },
        {
          id: "best-react-text-animation",
          question: "What are the best React text animation libraries?",
          answer:
            "Cyan UI includes text and animation components in its catalog. Check the current demos and docs to find the released effects and learn their props and dependencies.",
        },
        {
          id: "add-animations-react",
          question: "How do I add animations to React components?",
          answer:
            "Use `cyan list` to find a released component, then run `cyan add <component-name>` in your React project. Once its source is copied, customize supported props and Tailwind classes as needed.",
        },
        {
          id: "build-modern-dashboards",
          question: "How do I build modern dashboards using React components?",
          answer:
            "Combine Cyan UI's layout blocks, navigation bars, tables, cards, and chart components with a typed backend like Harbour and `@cyanstudios/sdk`.",
        },
        {
          id: "alternatives-to-shadcn",
          question: "What are the best alternatives to shadcn/ui?",
          answer:
            "Cyan UI is a strong alternative to shadcn/ui when you want the same source-owned Tailwind model plus richer built-in motion, text animations, charts, and interactive backgrounds.",
        },
        {
          id: "speed-up-react-dev",
          question: "How can I speed up React frontend development?",
          answer:
            "Use Cyan CLI to browse and add source-owned Cyan UI components with `cyan list` and `cyan add <name>`. Starting from reusable components can reduce repeated interface setup; review accessibility and behavior for your use case.",
        },
        {
          id: "reusable-tailwind-components",
          question: "Where can I find reusable Tailwind CSS components?",
          answer:
            "All Cyan UI components at `cyancli.com/ui/components` are built with Tailwind CSS tokens and can be installed individually with one CLI command.",
        },
      ],
    },
    {
      category: "Installation & Usage",
      items: [
        {
          id: "install-cyan-ui",
          question: "How do I install Cyan UI?",
          answer:
            "Use Node.js 22 or newer, open your React project folder, and run `npx cyanstudios@latest init` to create `cyan.config.json`. Then browse with `npx cyanstudios@latest list` and add a component using `npx cyanstudios@latest add <name>`.",
        },
        {
          id: "add-components-cli",
          question: "How do I add components using Cyan UI CLI?",
          answer:
            "Run `cyan add <component-name>` to add a component to the configured React project. Use `cyan list` first to find valid component names; Cyan CLI resolves declared component dependencies and required helpers.",
        },
        {
          id: "customize-cyan-ui",
          question: "How do I customize Cyan UI components?",
          answer:
            "Cyan UI adds component source to the destination configured in `cyan.config.json`. Open those files to adjust JSX, props, and Tailwind classes, and follow the component documentation for any related setup.",
        },
        {
          id: "use-with-tailwind",
          question: "How do I use Cyan UI with Tailwind CSS?",
          answer:
            "Cyan UI components use Tailwind CSS. Add them with Cyan CLI, then keep or change the generated utility classes to match your project’s design system. Check component docs for any required theme variables or configuration.",
        },
        {
          id: "install-all-components",
          question: "How do I install all Cyan UI components?",
          answer:
            "You can install components individually as needed or select multiple components and UI kits via the Cyan CLI and `/ui/wishlist` batch install command.",
        },
        {
          id: "use-cyan-ui-charts",
          question: "How do I use Cyan UI charts?",
          answer:
            "Install the chart component you need from `/ui/components`, pass your data series and axis keys as props, and style it with your existing Tailwind theme tokens.",
        },
        {
          id: "add-animated-text",
          question: "How do I add animated text components to React?",
          answer:
            "Browse the released text components with `cyan list text`, then add one with `cyan add <component-name>`. Follow that component’s documentation for its supported text, timing, and animation props.",
        },
      ],
    },
  ],
};

export default function UiFaqPage() {
  return <FaqPage data={UI_FAQ_DATA} />;
}
