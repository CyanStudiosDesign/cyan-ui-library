# Component name

One concise paragraph describing the component and its intended use.

## Installation

```bash
cyan add component-slug
```

Document any manual setup that cannot be derived from dependency metadata.

## Import

Use the canonical named export from the component directory barrel.

```tsx
import { ComponentName } from "@/components/category/component-slug";
```

## Usage

```tsx
<ComponentName />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `example` | `string` | — | Describe behavior rather than implementation. |

## Accessibility

Document keyboard behavior, labeling, focus management, semantic requirements,
and reduced-motion behavior where applicable.

## Dependencies

- Components: internal component dependencies
- Providers: required context providers
- Shared utilities: `cn` or `motion`
- Runtime packages: packages installed with the component
- Peer requirements: framework and styling requirements
- Source files: files copied by the CLI

## Examples

- **Example name:** Explain the use case demonstrated by the example.
