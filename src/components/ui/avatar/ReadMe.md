# Avatar Profile

A circular profile picture holder that handles user photos. If a photo fails to load or is missing, it instantly displays clean text initials instead so your layout never looks broken.

## Installation

```bash
cyan add avatar
```

Manual setup:

- Copy the avatar-profile component file into your local components/ui directory.
- Ensure the shared `cn` utility and global design tokens are available.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { AvatarProfile } from "@/components/ui/avatar";
```

## Usage

```tsx
export default function AvatarDemo() {
  return (
    <div className="flex w-full justify-center">
      <AvatarProfile
        imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        imageAlt="User Profile"
        fallbackText="SP"
      />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `imageUrl` | `string` | — | The web link or file path address pointing to the user's profile image. |
| `imageAlt` | `string` | — | Alternative text describing the picture. Crucial for screen readers and accessibility tools. |
| `fallbackText` | `string` | — | The letters or symbol (usually 1 to 3 initials) to show inside the circle if the photo breaks or isn't uploaded. |
| `className` | `string` | `undefined` | Custom style rules passed onto the outer element wrapper to override structural sizing parameters. |
| `imageClassName` | `string` | `undefined` | Custom classes applied to the native image element. |
| `imageProps` | `React.ImgHTMLAttributes<HTMLImageElement>` | `undefined` | Additional native image attributes. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `AvatarProfile.tsx`, `index.ts`

## Examples

- **Default Profile View:** The standard base rendering layout wrapper for displaying user profile elements cleanly.
- **Profile Display States:** A comprehensive view tracking side-by-side active images alongside triggered fallback states.

Interactive examples: [Avatar Profile documentation](/docs/component/avatar).
