# Dialog

A composable modal dialog with controlled and uncontrolled state, portal
rendering, focus management, and keyboard dismissal.

## Installation

```bash
cyan add dialog
```

Use `DialogTitle` to give every dialog an accessible name. Add
`DialogDescription` when supporting context is useful.

## Import

```tsx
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
```

## Usage

```tsx
import { Button } from "@/components/ui/button";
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
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Dialog.open` | `boolean` | — | Controls whether the dialog is open. |
| `Dialog.defaultOpen` | `boolean` | `false` | Sets the initial uncontrolled state. |
| `Dialog.onOpenChange` | `(open: boolean) => void` | — | Runs whenever the requested open state changes. |
| `DialogTrigger.asChild` | `boolean` | `false` | Merges trigger behavior into its child. |
| `DialogContent.closeOnEscape` | `boolean` | `true` | Allows Escape to dismiss the dialog. |
| `DialogContent.closeOnInteractOutside` | `boolean` | `true` | Allows interaction with the overlay to dismiss the dialog. |
| `DialogContent.showCloseButton` | `boolean` | `true` | Shows the top-right close control. |
| `DialogClose.asChild` | `boolean` | `false` | Merges close behavior into its child. |

All primitives also accept the native props for their rendered HTML element.

## Accessibility

- `DialogContent` renders through a portal with `role="dialog"` and
  `aria-modal="true"`.
- `DialogTitle` and `DialogDescription` provide the accessible name and
  description.
- Focus moves inside when the dialog opens, remains trapped while open, and
  returns to the trigger when it closes.
- Escape and interaction with the overlay dismiss the dialog by default.
- The default close button has an accessible name.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `@radix-ui/react-slot`, `clsx`, `lucide-react`,
  `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Dialog.tsx`, `Modal.tsx`, `index.ts`

## Examples

- **Uncontrolled dialog:** Dialog manages its own state.
- **Controlled dialog:** A parent owns `open` and `onOpenChange`.

Interactive examples: [Dialog documentation](/docs/component/dialog).
