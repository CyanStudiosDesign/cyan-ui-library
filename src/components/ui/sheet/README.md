# Sheet Component

A slide-over panel built on **Radix UI's Dialog** primitive. Animates in from any edge of the screen with a backdrop overlay.

> **File:** `components/ui/sheet.tsx`  
> **Dependency:** `@radix-ui/react-dialog`

---

## Table of Contents

- [Overview](#overview)
- [Installation](#installation)
- [Anatomy](#anatomy)
- [Basic Usage](#basic-usage)
- [Sides](#sides)
- [API Reference](#api-reference)
- [Named Exports](#named-exports)
- [CSS Variables](#css-variables)
- [Accessibility](#accessibility)

---

## Overview

`Sheet` is a slide-over drawer component that wraps [`@radix-ui/react-dialog`](https://www.radix-ui.com/primitives/docs/components/dialog). It inherits all accessibility features from the Dialog primitive — focus trapping, ARIA roles, keyboard dismissal — while presenting content in a fixed panel that slides in from a viewport edge.

**Great for:**

- Settings or edit forms
- Detail/preview panels
- Mobile navigation drawers
- Filter sidebars

---

## Installation

Install the Radix UI peer dependency if you haven't already:

```bash
# npm
npm install @radix-ui/react-dialog

# pnpm
pnpm add @radix-ui/react-dialog
```

Then place the component file in your project:

```
components/
└── ui/
    └── sheet.tsx
```

> ⚠️ **CSS variables required.** Sheet references `--z-modal`, `--duration-base`, and `--ease-out` from your design token layer. Make sure these are defined globally.

---

## Anatomy

Sheet is composed of several named sub-components that map directly to parts of the UI:

```
<Sheet>                        ← Root / context provider
  <SheetTrigger />             ← Opens the panel
  <SheetContent side="right">  ← Panel container (renders portal + overlay)
    <SheetHeader>
      <SheetTitle />           ← Accessible heading (aria-labelledby)
      <SheetDescription />     ← Supporting description text
    </SheetHeader>

    {/* your content here */}

    <SheetFooter>
      <SheetClose />           ← Dismisses the panel
    </SheetFooter>
  </SheetContent>
</Sheet>
```

> `SheetContent` automatically renders the `SheetOverlay` (backdrop) and the built-in close button (`×`) — you don't need to add these manually.

---

## Basic Usage

```tsx
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button>Open sheet</button>
      </SheetTrigger>

      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your account here.
          </SheetDescription>
        </SheetHeader>

        <p className="mt-4">Your content goes here...</p>

        <SheetFooter>
          <SheetClose asChild>
            <button>Cancel</button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
```

### Controlled open state

Use `open` and `onOpenChange` on `<Sheet>` for programmatic control:

```tsx
const [open, setOpen] = useState(false);

<Sheet open={open} onOpenChange={setOpen}>
  ...
</Sheet>;
```

---

## Sides

Pass the `side` prop to `SheetContent` to control which edge the panel enters from. Defaults to `"right"`.

| Value      | Behaviour                                    |
| ---------- | -------------------------------------------- |
| `"right"`  | _(default)_ Slides in from the right edge    |
| `"left"`   | Slides in from the left — classic nav drawer |
| `"top"`    | Drops down from the top of the screen        |
| `"bottom"` | Rises from the bottom — mobile bottom sheet  |

```tsx
<SheetContent side="left">...</SheetContent>
<SheetContent side="bottom">...</SheetContent>
```

---

## API Reference

### `<Sheet>` — Root

| Prop           | Type                      | Default | Description                            |
| -------------- | ------------------------- | ------- | -------------------------------------- |
| `open`         | `boolean`                 | —       | Controlled open state                  |
| `onOpenChange` | `(open: boolean) => void` | —       | Called when open state changes         |
| `defaultOpen`  | `boolean`                 | `false` | Initial open state (uncontrolled)      |
| `modal`        | `boolean`                 | `true`  | Traps focus inside the sheet when open |

---

### `<SheetContent>`

| Prop        | Type                                     | Default   | Description                                           |
| ----------- | ---------------------------------------- | --------- | ----------------------------------------------------- |
| `side`      | `"top" \| "right" \| "bottom" \| "left"` | `"right"` | Which edge the panel slides in from                   |
| `className` | `string`                                 | —         | Additional Tailwind classes merged via `cn()`         |
| `children`  | `ReactNode`                              | —         | Panel content. Close button is rendered automatically |

All other props are forwarded to `SheetPrimitive.Content` from Radix UI.

---

### `<SheetTrigger>`

Renders the element that opens the sheet. Use `asChild` to forward props to your own button or element:

```tsx
<SheetTrigger asChild>
  <button className="btn">Open</button>
</SheetTrigger>
```

---

### `<SheetClose>`

Renders a dismiss control. Use inside `SheetFooter` or anywhere inside `SheetContent`:

```tsx
<SheetClose asChild>
  <button variant="outline">Cancel</button>
</SheetClose>
```

---

### `<SheetHeader>`

A flex column wrapper for the title area. Includes `pr-8` to avoid overlap with the auto-rendered close button.

---

### `<SheetFooter>`

A flex row wrapper for action buttons. Stacks vertically on mobile, aligns to the right on `sm+`.

---

### `<SheetTitle>`

Maps to Radix's `Dialog.Title`. Used for `aria-labelledby` on the sheet — **always include this**, even if visually hidden.

---

### `<SheetDescription>`

Maps to Radix's `Dialog.Description`. Used for `aria-describedby` — optional but recommended.

---

## Named Exports

All exports come from a single file:

```ts
export {
  Sheet, // Root
  SheetTrigger, // Opens the panel
  SheetClose, // Closes the panel
  SheetContent, // Panel container
  SheetHeader, // Title area wrapper
  SheetFooter, // Actions row
  SheetTitle, // Accessible heading
  SheetDescription, // Supporting text
};
```

---

## CSS Variables

Sheet references these tokens from your global design system:

| Variable          | Used by          | Purpose                        |
| ----------------- | ---------------- | ------------------------------ |
| `--z-modal`       | Overlay, Content | Z-index for the modal layer    |
| `--duration-base` | Overlay, Content | Enter/exit transition duration |
| `--ease-out`      | Overlay, Content | Timing function for animations |

Example definition:

```css
:root {
  --z-modal: 50;
  --duration-base: 200ms;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}
```

---

## Accessibility

Sheet extends Radix UI Dialog and is **accessible by default** — no extra configuration needed.

| Feature              | Behaviour                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------ |
| **Focus trap**       | Focus is locked inside the sheet when open, and returned to the trigger on close           |
| **Keyboard dismiss** | Pressing `Escape` closes the sheet                                                         |
| **Scroll lock**      | Background page scroll is disabled while the sheet is open                                 |
| **ARIA roles**       | Content element has `role="dialog"`. `SheetTitle` wires up `aria-labelledby` automatically |
| **Close button**     | Built-in `×` button has `aria-label="Close sheet"`                                         |

> 💡 Always include a `<SheetTitle>` inside `<SheetContent>`. If you don't want a visible title, use a visually-hidden utility — but never omit it entirely, as screen readers use it to announce the dialog.

---

_Built on `@radix-ui/react-dialog` · Tailwind CSS · TypeScript_
