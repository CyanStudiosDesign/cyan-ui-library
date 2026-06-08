# ToastManager

A stacked toast notification component with enter/exit animations, auto-dismiss, and an Undo button. Multiple toasts stack visually with a layered depth effect — each new toast appears at the front while older ones scale back behind it.

## Import

```tsx
import ToastManager from "@/components/ui/toast/ToastManager";
```

## Basic Usage

`ToastManager` is self-contained. Drop it in and click the trigger button to fire toasts.

```tsx
<ToastManager />
```

## How It Works

Each click on the Show Toast button adds a new toast to the stack. Toasts auto-dismiss after **4 seconds**. The stack shows a maximum of **3 toasts** at a time — older toasts behind the limit are hidden but still tracked.

```tsx
const MAX_VISIBLE = 3; // maximum toasts shown at once
const Y_STEP = 8; // vertical offset (px) per level in the stack
const SCALE_STEP = 0.05; // scale reduction per level in the stack
```

## Props

## ToastManager

`ToastManager` takes no props. Toast content, stack behavior, and dismiss timing are all handled internally.

## Stack Behavior

Toasts stack from the bottom right of the viewport. The frontmost toast is fully interactive. Toasts behind it are scaled down and offset upward to create a layered depth effect.

```tsx
// Front toast  — full opacity, full scale, pointer events on
// Second toast — slightly scaled back, offset upward
// Third toast  — more scaled, offset further, opacity 0.6
// Beyond third — hidden (opacity 0), pointer events off
```

## Dismiss Behavior

Each toast can be dismissed in two ways — automatically after 4 seconds, or manually via the Undo button.

```tsx
// Auto-dismiss after 4000ms
const timer = setTimeout(() => dismiss(id), 4000);

// Manual dismiss via Undo button
<button onClick={() => dismiss(toast.id)}>Undo</button>;
```

Dismissing a toast triggers a 300ms exit animation before it is removed from the DOM. The auto-dismiss timer is also cleared if the toast is manually dismissed before it fires.

## Styling

The component uses a mix of design tokens from `globals.css` and hardcoded Tailwind classes for the toast card itself.

Design tokens used:

- `--color-inverse`
- `--color-fg-inverse`
- `--radius-lg`, `--radius-md`
- `--shadow-lg`
- `--spacing-1`, `--spacing-3`, `--spacing-4`, `--spacing-8`
- `--text-sm`, `--text-xs`
- `--duration-fast`

Hardcoded toast card styles:

- `bg-zinc-900` — toast background
- `border border-white/10` — subtle border
- `text-white` / `text-zinc-300` — title and description colors

The toast stack is always fixed to the **bottom-right** of the viewport (`fixed bottom-5 right-5`) and is **360px wide**. To change position or width, update those values directly in the component.

## Notes

- `ToastManager` is a `"use client"` component and must run in the browser.
- Toast IDs are generated using a module-level counter (`toastCount`). They are unique per session but reset on page reload.
- All active timers are cleared on unmount via the `useEffect` cleanup.
- Toast content (title and description) is hardcoded. Extend `addToast` to accept parameters if you need dynamic content.
- Only the frontmost toast receives pointer events. Toasts behind it have `pointerEvents: "none"` to prevent accidental interaction.
- The enter animation uses a `10ms` delay after adding the toast to state to trigger the CSS transition correctly.
