import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<DialogUi />`;

const controlledExampleCode = `const ControlledDialogExample = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-surface border border-border rounded-xl">
      <p className="text-xs text-fg-muted">Drive modal presentation layer from any external navbar or profile dashboard action container.</p>
      
      <button 
        onClick={() => setIsOpen(true)} 
        className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors"
      >
        Trigger Custom Profile Form
      </button>

      {isOpen && (
        <ModalUi handleClose={() => setIsOpen(false)} />
      )}
    </div>
  );
};`;

export const dialogDoc: ComponentDoc = {
  slug: "dialog",
  title: "Dialog",
  description:
    "An overlay dialog box windows window component providing controlled and standalone presentation layers for form entry and global modal messaging workflows.",

  installation: {
    command: "cyan add dialog",
    manual: [
      "Copy the dialog and modal component files into your components/ui/dialog directory.",
      "Ensure lucide-react is configured in your project layout to provide standard close-window vector anchors.",
    ],
  },

  usage: {
    importCode: `import DialogUi from "@/components/ui/dialog/DialogUi";\nimport ModalUi from "@/components/ui/dialog/ModalUi";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "uncontrolled-trigger",
      title: "Basic Uncontrolled Block",
      description: "An encapsulated standalone wrapper structure hosting its own toggle state metrics and inline canvas trigger button elements.",
      previewKey: "dialog-uncontrolled",
      code: defaultExampleCode,
    },
    {
      id: "controlled-visibility",
      title: "Programmatic Controlled Bridge",
      description: "Separates trigger logic parameters from presentational frames to toggle modal visibility based on broader app state context changes.",
      previewKey: "dialog-controlled",
      code: controlledExampleCode,
    },
  ],

  props: [
    {
      name: "ModalUi.handleClose",
      type: "() => void",
      description: "Critical execution callback loop fired when backdrop blur sheets, top header close buttons, or footer cancel nodes register user click operations.",
    },
  ],
};