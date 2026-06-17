import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function DialogDemo() {
  return (
    <DialogUi />
  );
}`;

export const dialogDoc: ComponentDoc = {
  slug: "dialog",
  title: "Dialog",
  description:
    "A floating modal popover box overlay that interrupts the screen layout to display structured forms, confirmation steps, or multi-input workflow flows.",

  installation: {
    command: "cyan add dialog",
    manual: [
      "Copy the dialog and modal component files directly into your local components/ui/dialog directory.",
      "Ensure lucide-react is installed in your setup to display the header 'X' close action icon.",
    ],
  },

  usage: {
    importCode: `import DialogUi from "@/components/ui/dialog/DialogUi";\nimport ModalUi from "@/components/ui/dialog/ModalUi";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "dialog-uncontrolled",
      title: "Self-Contained Uncontrolled Trigger",
      description: "A plug-and-play dialog setup containing its own internal button triggers and localized layout state loops.",
      previewKey: "dialog-uncontrolled",
      code: `import DialogUi from "@/components/ui/dialog/DialogUi";

export default function DialogUncontrolledDemo() {
  return (
    <div className="max-w-xl mx-auto">
      <DialogUi />
    </div>
  );
}`,
    },
    {
      id: "dialog-controlled",
      title: "Programmatic Controlled Framework",
      description: "Demonstrates how to link the open state cleanly to navigation hooks or outer parent page layout containers.",
      previewKey: "dialog-controlled",
      code: `import * as React from "react";
import ModalUi from "@/components/ui/dialog/ModalUi";

export default function DialogControlledDemo() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex flex-col items-center gap-4 p-6 bg-surface border border-border rounded-xl">
        <p className="text-xs text-fg-muted text-center">
          Drive modal presentation layer from any external navbar or profile dashboard action container.
        </p>
        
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
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "ModalUi.handleClose",
      type: "() => void",
      description:
        "The mandatory operation function triggered when a user clicks the dimmed outer background layout sheet, tabs the top header 'X' button, or taps the Cancel option choice.",
    },
  ],
};