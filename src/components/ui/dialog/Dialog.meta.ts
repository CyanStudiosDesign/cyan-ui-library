import type { ComponentMeta } from "@/registry/types";

export const dialogMeta: ComponentMeta = {
  "slug": "dialog",
  "title": "Dialog",
  "category": "feedback",
  "description": "A composable modal dialog with controlled and uncontrolled state, portal rendering, focus management, and keyboard dismissal.",
  "installation": {
    "command": "cyan add dialog",
    "manual": [
      "Use DialogTitle to give the dialog an accessible name.",
      "Add DialogDescription when supporting context is useful."
    ]
  },
  "dependencies": {
    "packages": [
      "@radix-ui/react-slot",
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import {\n  Dialog,\n  DialogClose,\n  DialogContent,\n  DialogDescription,\n  DialogFooter,\n  DialogHeader,\n  DialogTitle,\n  DialogTrigger,\n} from \"@/components/ui/dialog\";",
    "exampleCode": "import { Button } from \"@/components/ui/button\";\nimport {\n  Dialog,\n  DialogClose,\n  DialogContent,\n  DialogDescription,\n  DialogFooter,\n  DialogHeader,\n  DialogTitle,\n  DialogTrigger,\n} from \"@/components/ui/dialog\";\n\nexport default function DialogDemo() {\n  return (\n    <Dialog>\n      <DialogTrigger asChild>\n        <Button>Open dialog</Button>\n      </DialogTrigger>\n\n      <DialogContent>\n        <DialogHeader>\n          <DialogTitle>Edit profile</DialogTitle>\n          <DialogDescription>\n            Make changes, then save when you are finished.\n          </DialogDescription>\n        </DialogHeader>\n\n        <div className=\"px-6 py-4\">Your content</div>\n\n        <DialogFooter>\n          <DialogClose asChild>\n            <Button variant=\"outline\">Cancel</Button>\n          </DialogClose>\n          <DialogClose asChild>\n            <Button>Save changes</Button>\n          </DialogClose>\n        </DialogFooter>\n      </DialogContent>\n    </Dialog>\n  );\n}"
  },
  "composition": {
    "name": "Dialog",
    "children": [
      {
        "name": "DialogTrigger"
      },
      {
        "name": "DialogContent",
        "children": [
          {
            "name": "DialogHeader",
            "children": [
              {
                "name": "DialogTitle"
              },
              {
                "name": "DialogDescription"
              }
            ]
          },
          {
            "name": "Your content"
          },
          {
            "name": "DialogFooter",
            "children": [
              {
                "name": "DialogClose"
              }
            ]
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "dialog-uncontrolled",
      "title": "Uncontrolled dialog",
      "description": "Dialog manages its own state while trigger and close controls remain fully composable.",
      "demo": "DialogUncontrolledPreview",
      "code": "import { Button } from \"@/components/ui/button\";\nimport {\n  Dialog,\n  DialogClose,\n  DialogContent,\n  DialogDescription,\n  DialogFooter,\n  DialogHeader,\n  DialogTitle,\n  DialogTrigger,\n} from \"@/components/ui/dialog\";\n\nexport default function DialogDemo() {\n  return (\n    <Dialog>\n      <DialogTrigger asChild>\n        <Button>Open dialog</Button>\n      </DialogTrigger>\n\n      <DialogContent>\n        <DialogHeader>\n          <DialogTitle>Edit profile</DialogTitle>\n          <DialogDescription>\n            Make changes, then save when you are finished.\n          </DialogDescription>\n        </DialogHeader>\n\n        <div className=\"px-6 py-4\">Your content</div>\n\n        <DialogFooter>\n          <DialogClose asChild>\n            <Button variant=\"outline\">Cancel</Button>\n          </DialogClose>\n          <DialogClose asChild>\n            <Button>Save changes</Button>\n          </DialogClose>\n        </DialogFooter>\n      </DialogContent>\n    </Dialog>\n  );\n}"
    },
    {
      "id": "dialog-controlled",
      "title": "Controlled dialog",
      "description": "The parent owns the open state and can respond to every state change.",
      "demo": "DialogControlledPreview",
      "code": "import { useState } from \"react\";\nimport { Button } from \"@/components/ui/button\";\nimport {\n  Dialog,\n  DialogContent,\n  DialogDescription,\n  DialogHeader,\n  DialogTitle,\n} from \"@/components/ui/dialog\";\n\nexport default function ControlledDialogDemo() {\n  const [open, setOpen] = useState(false);\n\n  return (\n    <>\n      <Button onClick={() => setOpen(true)}>Open dialog</Button>\n\n      <Dialog open={open} onOpenChange={setOpen}>\n        <DialogContent>\n          <DialogHeader>\n            <DialogTitle>Controlled dialog</DialogTitle>\n            <DialogDescription>\n              The parent component owns this dialog's state.\n            </DialogDescription>\n          </DialogHeader>\n        </DialogContent>\n      </Dialog>\n    </>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "Dialog.open",
      "type": "boolean",
      "description": "Controls whether the dialog is open."
    },
    {
      "name": "Dialog.defaultOpen",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Sets the initial state of an uncontrolled dialog."
    },
    {
      "name": "Dialog.onOpenChange",
      "type": "(open: boolean) => void",
      "description": "Runs whenever the requested open state changes."
    },
    {
      "name": "DialogTrigger.asChild",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Merges trigger behavior into its child element."
    },
    {
      "name": "DialogContent.closeOnEscape",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Allows Escape to dismiss the dialog."
    },
    {
      "name": "DialogContent.closeOnInteractOutside",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Allows interaction with the overlay to dismiss the dialog."
    },
    {
      "name": "DialogContent.showCloseButton",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Shows the accessible close button in the top-right corner."
    }
  ]
};
