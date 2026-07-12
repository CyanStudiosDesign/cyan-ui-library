# Toast

A simple toast notification system made up of two components. `ToastUi` renders the visible notification, and `ToastVisibility` manages a small stacked queue that appears and disappears automatically.

## Import

```tsx
import ToastUi from "@/components/ui/toast/ToastUi";
import ToastVisibility from "@/components/ui/toast/ToastVisibility";
```

## Basic Usage

Use `ToastVisibility` when you want a self-contained demo with a trigger button already included.

```tsx
<ToastVisibility />
```

Use `ToastUi` directly when you want to control visibility yourself.

```tsx
{
  showToast && (
    <ToastUi
      toastMessage="Event has been created"
      toastDescription="Sunday, December 03, 2023 at 9:00 AM"
      actionLabel="Undo"
      onAction={() => setShowToast(false)}
    />
  );
}
```

## Controlled Usage

If you need to trigger the toast from outside the component, manage `showToast` state yourself and conditionally render `ToastUi`.

```tsx
const [showToast, setShowToast] = useState(false);

const handleSave = () => {
  // do something
  setShowToast(true);
  setTimeout(() => setShowToast(false), 3000);
};

return (
  <>
    <button onClick={handleSave}>Save</button>
    {showToast && (
      <ToastUi
        toastMessage="Changes saved!"
        toastDescription="Your preferences were updated."
        actionLabel="Undo"
        onAction={() => setShowToast(false)}
      />
    )}
  </>
);
```

## Props

## ToastUi

| Prop               | Type         | Default  | Description                                             |
| ------------------ | ------------ | -------- | ------------------------------------------------------- |
| `toastMessage`     | `string`     | Required | The message text displayed inside the toast.            |
| `toastDescription` | `string`     | Optional | Secondary line displayed below the primary message.     |
| `actionLabel`      | `string`     | Optional | Text for the optional action button.                    |
| `onAction`         | `() => void` | Optional | Handler for the optional action button.                 |
| `stackIndex`       | `number`     | `0`      | Visual offset used when rendering multiple toast items. |

## ToastVisibility

`ToastVisibility` takes no props. It manages its own internal stacked queue and includes a trigger button for demonstration purposes. Repeated clicks add new toasts on top while older toasts remain partially visible underneath.

## Auto-dismiss Behavior

Each toast dismisses itself automatically after **3 seconds**. This is handled inside `ToastVisibility` with per-toast timers that are cleaned up if the component unmounts.

```tsx
const timerId = setTimeout(() => {
  setToasts((currentToasts) =>
    currentToasts.filter((toast) => toast.id !== nextToast.id),
  );
}, 3000);
```

## Styling

The components use design tokens from `globals.css`, such as:

- `--color-inverse`
- `--color-border`
- `--color-primary`
- `--color-fg-inverse`
- `--color-canvas`
- `--z-toast`
- `--radius-lg`, `--radius-md`
- `--shadow-md`, `--shadow-sm`
- `--spacing-4`, `--spacing-8`
- `--text-sm`
- `--font-medium`

The toast is fixed at the **top center** of the viewport and uses the semantic toast layer (`z-[var(--z-toast)]`). To change its position, update the positioning classes directly in `ToastUi`.

```tsx
// Default position — top center
<div className="fixed inset-x-0 top-4 mx-auto z-[var(--z-toast)] ...">

// Example: bottom right
<div className="fixed bottom-4 right-4 z-[var(--z-toast)] ...">
```

## Notes

- `ToastUi` is a purely presentational component. It has no internal state or side effects.
- `ToastVisibility` is a `"use client"` component and must run in the browser.
- The auto-dismiss duration is hardcoded to `3000ms` in `ToastVisibility`. Extract it to a prop or constant if you need it to be configurable.
- `ToastUi` must be conditionally rendered by the parent — it has no built-in show/hide logic.
- `ToastVisibility` must be placed inside a `"use client"` boundary.
