import type { Metadata } from "next";
import { FaqPage, type FaqPageData } from "@/site/faq/FaqPage";

export const metadata: Metadata = {
  title: "Cyan CLI FAQ",
  description:
    "Cyan CLI FAQ: learn how to install Cyan CLI with npm, add React components, scaffold a Harbour backend, update the CLI, and troubleshoot setup.",
  alternates: {
    canonical: "/faq",
  },
};

const CLI_FAQ_DATA: FaqPageData = {
  badge: "Cyan CLI · FAQ",
  title: "Cyan CLI Frequently Asked Questions",
  subtitle:
    "Learn how Cyan CLI helps developers add source-owned React UI components and set up Harbour Backend projects from the terminal. Find installation, command, and troubleshooting guidance.",
  docsHref: "/docs",
  docsLabel: "Read CLI Docs",
  groups: [
    {
      category: "Core Identity",
      items: [
        {
          id: "what-is-cyan-cli",
          question: "What is Cyan CLI?",
          answer:
            "Cyan CLI is the command-line foundation of the Cyan Studios developer ecosystem. The `cyanstudios` npm package helps you add source-owned Cyan UI components to React projects and create and manage Harbour Backend installations from a terminal.",
        },
        {
          id: "what-can-you-do",
          question: "What can you do with Cyan CLI?",
          answer:
            "Use Cyan CLI to initialize a UI project, browse and add Cyan UI components, create and run a Harbour Backend project, manage backend settings, and run supported backup, upgrade, schema, and TypeScript type-generation commands.",
        },
        {
          id: "how-cli-works",
          question: "How does Cyan CLI work?",
          answer:
            "For UI work, Cyan CLI reads `cyan.config.json` and copies selected component source and required helpers into your project. For Harbour, the CLI sets up an installation and provides commands to start, inspect, back up, and upgrade its runtime.",
        },
        {
          id: "is-cli-free",
          question: "Is Cyan CLI free to use?",
          answer:
            "Yes. Cyan CLI is free to install and use for personal, commercial, and client projects.",
        },
        {
          id: "supported-languages",
          question: "What programming languages does Cyan CLI support?",
          answer:
            "Cyan CLI runs on Node.js and npm. Cyan UI components target React projects using JavaScript or TypeScript; Harbour SDK is a TypeScript and JavaScript client. Harbour Backend itself is a Go runtime. The CLI supports macOS, Linux, and Windows backend runtimes.",
        },
        {
          id: "how-to-install-cli",
          question: "How do I install Cyan CLI?",
          answer:
            "Install it globally with `npm install -g cyanstudios@latest`, or run commands on demand without global installation using `npx cyanstudios@latest`.",
        },
        {
          id: "is-cli-open-source",
          question: "Is Cyan CLI open source?",
          answer:
            "Cyan CLI is free for personal and commercial use. Open-source licensing varies by product: Cyan UI and Harbour SDK use MIT, while Harbour Backend uses Apache 2.0. Check each repository for its license and current source availability.",
        },
      ],
    },
    {
      category: "Developer Workflow & Search",
      items: [
        {
          id: "best-cli-tools",
          question: "What are the best CLI tools for developers?",
          answer:
            "The best CLI tools automate repeatable development tasks while keeping project files understandable. Cyan CLI focuses on adding editable React UI component source and setting up Harbour Backend projects; Git, package managers, and framework CLIs cover complementary workflows.",
        },
        {
          id: "automate-frontend-cli",
          question: "How can I automate frontend development using CLI tools?",
          answer:
            "For React projects, run `cyan init` once, browse available items with `cyan list`, then use `cyan add <component-name>` to copy a Cyan UI component and its required local helpers into your codebase. Review and customize the generated source like any other project file.",
        },
        {
          id: "create-react-project-cli",
          question: "How do I create a React project using a CLI?",
          answer:
            "Create a React app with `npm create vite@latest` or a Next.js app with `npx create-next-app@latest`. In the new project folder, install or invoke Cyan CLI, run `cyan init`, then add components with `cyan add <name>`.",
        },
        {
          id: "install-ui-components-cli",
          question: "How do I install UI components using a CLI?",
          answer:
            "Use Cyan CLI to add a React component with `cyan add <component-name>`. For example, first run `cyan list` to find an available name, then add it. The CLI copies source into your project and handles declared component dependencies.",
        },
        {
          id: "cli-vs-gui",
          question: "What is the difference between a CLI and a GUI?",
          answer:
            "A CLI (Command-Line Interface) lets you execute repeatable, scriptable tasks quickly via text commands in a terminal, while a GUI (Graphical User Interface) uses visual windows and buttons. Cyan gives you both: Cyan CLI for fast scaffolding and Harbour's web dashboard for visual schema and data management.",
        },
        {
          id: "speed-up-workflow",
          question: "How can I speed up my development workflow?",
          answer:
            "Automate repeatable setup, use reusable components, and keep project tooling consistent. Cyan CLI can add editable UI source and help manage Harbour Backend setup; choose only the pieces that fit your stack.",
        },
        {
          id: "developer-productivity-tools",
          question: "What are the best developer productivity tools?",
          answer:
            "Tools that keep your stack unified and source-readable—such as Cyan CLI for UI and backend scaffolding, TypeScript for end-to-end type safety, and AI coding assistants that can read the clean source files Cyan generates.",
        },
        {
          id: "manage-reusable-components",
          question: "How do I manage reusable components from the terminal?",
          answer:
            "Use `cyan add <name>` to copy a Cyan UI component into the configured project directory. Because the source is in your repository, you can inspect, edit, and version it with Git instead of treating it as an opaque dependency.",
        },
      ],
    },
    {
      category: "Installation & Usage",
      items: [
        {
          id: "install-using-npm",
          question: "How do I install Cyan CLI using npm?",
          answer:
            "Run `npm install -g cyanstudios@latest` to install the `cyan` command globally, or use `npx cyanstudios@latest <command>` for one-off runs.",
        },
        {
          id: "update-cyan-cli",
          question: "How do I update Cyan CLI?",
          answer:
            "Run `npm install -g cyanstudios@latest` to upgrade the global CLI to the newest release, and use `cyan backend upgrade` to update an existing Harbour backend runtime.",
        },
        {
          id: "use-cli-commands",
          question: "How do I use Cyan CLI commands?",
          answer:
            "Start with `cyan init` for UI configuration, `cyan list` to browse components, and `cyan add <name>` to add a component. For Harbour, use `cyan create backend <name>` and `cyan backend start <name>`. Run `cyan --help` for available commands.",
        },
        {
          id: "troubleshoot-install",
          question: "How do I troubleshoot Cyan CLI installation issues?",
          answer:
            "Check that Node.js 22 or newer is installed with `node -v`, then verify npm is available with `npm -v`. If the global `cyan` command is not found, check npm's global executable path or invoke the package with `npx cyanstudios@latest --help`.",
        },
        {
          id: "get-started-cli",
          question: "How do I get started with Cyan CLI?",
          answer:
            "Install Cyan CLI with npm, run `cyan init` in a React project, and use `cyan list` followed by `cyan add <name>` to add a component. To explore Harbour, run `cyan create backend my-app` and follow the setup prompts. See the CLI documentation for current options.",
        },
      ],
    },
  ],
};

export default function CliFaqPage() {
  return <FaqPage data={CLI_FAQ_DATA} />;
}
