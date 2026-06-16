# Checkbox Component

A lightweight, accessible, and design-system-friendly Checkbox component built with React, TypeScript, Tailwind CSS, and Lucide React.

The component supports both controlled and uncontrolled state management, smooth animations, disabled states, accessibility features, and full design-system integration.

---

# Features

* Controlled Mode
* Uncontrolled Mode
* Accessible Checkbox Semantics
* Keyboard Accessible
* Disabled State Support
* Smooth Checkmark Animations
* Forward Ref Support
* Custom Styling Support
* Design System Integration
* TypeScript Support

---

# Installation

Required dependency:

```bash
npm install lucide-react
```

---

# Import

```tsx
import { Checkbox } from "@/components/ui/checkbox";
```

---

# Basic Usage

## Uncontrolled Checkbox

```tsx
<Checkbox />
```

The component manages its own checked state internally.

---

## Default Checked

```tsx
<Checkbox
  defaultChecked
/>
```

or

```tsx
<Checkbox
  defaultChecked={true}
/>
```

---

## Controlled Checkbox

```tsx
const [checked, setChecked] = useState(false);

<Checkbox
  checked={checked}
  onChange={setChecked}
/>
```

In controlled mode, the parent component becomes the source of truth.

---

# Complete Example

```tsx
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export default function Example() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Checkbox
        checked={accepted}
        onChange={setAccepted}
      />

      <span>
        Accept Terms and Conditions
      </span>
    </div>
  );
}
```

---

# Controlled vs Uncontrolled

The component supports both patterns.

## Uncontrolled

```tsx
<Checkbox
  defaultChecked={false}
/>
```

The component manages state internally using:

```tsx
useState(defaultChecked)
```

Best for:

* Simple forms
* Small applications
* Quick implementations

---

## Controlled

```tsx
<Checkbox
  checked={checked}
  onChange={setChecked}
/>
```

The parent manages state.

Best for:

* Form libraries
* Global state
* Complex workflows
* Validation systems

---

# Props

```ts
interface CheckboxProps
  extends Omit<
    React.ComponentPropsWithRef<"button">,
    "onChange"
  > {

  checked?: boolean;

  defaultChecked?: boolean;

  onChange?: (
    checked: boolean
  ) => void;
}
```

---

# Checked State

The checkbox determines its state using:

```tsx
const isControlled =
  checked !== undefined;
```

and

```tsx
const isChecked =
  isControlled
    ? checked
    : localChecked;
```

Benefits:

* Flexible API
* Familiar React pattern
* Design-system friendly

---

# Change Handling

```tsx
onChange?.(!isChecked);
```

The callback returns:

```ts
boolean
```

Example:

```tsx
<Checkbox
  onChange={(checked) => {
    console.log(checked);
  }}
/>
```

Output:

```text
true
false
```

---

# Disabled State

Disable interaction when necessary.

```tsx
<Checkbox disabled />
```

or

```tsx
<Checkbox
  disabled={true}
/>
```

---

## Disabled Behavior

Disabled checkboxes:

* Cannot be clicked
* Cannot toggle state
* Ignore events
* Show disabled styling

Applied styles:

```txt
cursor-not-allowed
opacity-60
bg-disabled
border-disabled
```

---

# Accessibility

The component includes:

```tsx
role="checkbox"
```

```tsx
aria-checked
```

```tsx
aria-disabled
```

Benefits:

* Screen reader support
* Better semantic meaning
* Improved accessibility compliance

---

# Keyboard Accessibility

Because the component is built using:

```tsx
<button />
```

users can interact using:

```text
Tab
```

to focus

and

```text
Space
Enter
```

to activate

Benefits:

* Better accessibility
* Improved keyboard support
* WCAG-friendly interaction

---

# Unique ID Generation

The component automatically generates IDs using:

```tsx
useId()
```

Example:

```tsx
const generatedId = useId();
```

Benefits:

* Prevents collisions
* SSR-safe
* React recommended

Custom IDs are also supported.

```tsx
<Checkbox id="terms" />
```

---

# Animations

The component includes animated checkmark transitions.

Checked state:

```txt
opacity-100
scale-100
rotate-0
```

Unchecked state:

```txt
opacity-0
scale-50
-rotate-12
```

Benefits:

* Smoother interaction
* Better visual feedback
* Modern UI feel

---

# Focus States

Focus styles are included.

```tsx
focus-ring-visible
```

Benefits:

* Keyboard accessibility
* Better usability
* Design-system consistency

---

# Forward Ref Support

The component supports React refs.

```tsx
const ref =
  useRef<HTMLButtonElement>(null);

<Checkbox ref={ref} />
```

Use cases:

* Focus management
* Form integrations
* Accessibility workflows

---

# Styling Architecture

The component uses conditional styling based on:

```tsx
isChecked
```

and

```tsx
disabled
```

States:

### Unchecked

```txt
bg-canvas
border-border
```

### Checked

```txt
bg-inverse
border-inverse
text-canvas
```

### Disabled

```txt
bg-disabled
border-disabled
opacity-60
```

---

# Design System Integration

Uses semantic design tokens:

```txt
bg-canvas
bg-inverse

border-border
border-disabled

text-canvas

focus-ring-visible
```

Benefits:

* Theme support
* Dark mode support
* Consistent styling
* Centralized design control

---

# Strengths

1. Controlled & Uncontrolled Support
2. Accessibility Built-In
3. Keyboard Friendly
4. Disabled State Support
5. Smooth Animations
6. Forward Ref Support
7. TypeScript Safe
8. Design-System Ready
9. Lightweight Architecture
10. Production-Ready Foundation

---

# Future Improvements

Potential upgrades:

* Indeterminate State
* Checkbox Groups
* Label Component
* Validation States
* Error Messaging
* Size Variants
* Color Variants
* Form Library Adapters

---

# Tech Stack

* React
* TypeScript
* Tailwind CSS
* Lucide React

---

# Architecture Summary

This Checkbox component separates:

* State Management
* Accessibility Logic
* Interaction Handling
* Animation Logic
* Styling Logic

into independent layers.

The result is a scalable, maintainable, and production-ready checkbox component suitable for forms, settings panels, dashboards, and modern design systems.
