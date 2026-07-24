import type { ComponentDoc } from "@/registry/types";

const defaultExampleCode = `import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes, then save when you are finished.
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 py-4">Your content</div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save changes</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`;

export const dialogDoc: ComponentDoc = {
  slug: "dialog",
  title: "Dialog",
  description:
    "A composable modal dialog with controlled and uncontrolled state, portal rendering, focus management, and keyboard dismissal.",

  installation: {
    command: "cyan add dialog",
    manual: [
      "Use DialogTitle to give the dialog an accessible name.",
      "Add DialogDescription when supporting context is useful.",
    ],
  },

  usage: {
    importCode: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
    name: "Dialog",
    children: [
      { name: "DialogTrigger" },
      {
        name: "DialogContent",
        children: [
          {
            name: "DialogHeader",
            children: [
              { name: "DialogTitle" },
              { name: "DialogDescription" },
            ],
          },
          { name: "Your content" },
          {
            name: "DialogFooter",
            children: [{ name: "DialogClose" }],
          },
        ],
      },
    ],
  },

  examples: [
    {
      id: "dialog-uncontrolled",
      title: "Uncontrolled dialog",
      description:
        "Dialog manages its own state while trigger and close controls remain fully composable.",
      previewKey: "dialog-uncontrolled",
      code: defaultExampleCode,
    },
    {
      id: "dialog-controlled",
      title: "Controlled dialog",
      description:
        "The parent owns the open state and can respond to every state change.",
      previewKey: "dialog-controlled",
      code: `import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ControlledDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Controlled dialog</DialogTitle>
            <DialogDescription>
              The parent component owns this dialog's state.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}`,
    },
  ],

  props: [
    {
      name: "Dialog.open",
      type: "boolean",
      description: "Controls whether the dialog is open.",
    },
    {
      name: "Dialog.defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "Sets the initial state of an uncontrolled dialog.",
    },
    {
      name: "Dialog.onOpenChange",
      type: "(open: boolean) => void",
      description: "Runs whenever the requested open state changes.",
    },
    {
      name: "DialogTrigger.asChild",
      type: "boolean",
      defaultValue: "false",
      description: "Merges trigger behavior into its child element.",
    },
    {
      name: "DialogContent.closeOnEscape",
      type: "boolean",
      defaultValue: "true",
      description: "Allows Escape to dismiss the dialog.",
    },
    {
      name: "DialogContent.closeOnInteractOutside",
      type: "boolean",
      defaultValue: "true",
      description: "Allows interaction with the overlay to dismiss the dialog.",
    },
    {
      name: "DialogContent.showCloseButton",
      type: "boolean",
      defaultValue: "true",
      description: "Shows the accessible close button in the top-right corner.",
    },
  ],
};
