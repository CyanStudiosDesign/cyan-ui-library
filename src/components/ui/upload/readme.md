# Upload

A reusable file upload list component supporting multiple upload states including ready, uploading, processing, success, and error with retry and remove actions.

## Installation

```bash
cyan add upload
```

Manual setup:

- Copy the upload component into your local components/ui directory.
- Ensure lucide-react is installed for the default icons.
- Import the Upload component wherever file uploads need to be displayed.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Upload } from "@/components/ui/upload";
```

## Usage

```tsx
import * as React from "react";
import { Upload, UploadFile } from "@/components/ui/upload";

export default function UploadDemo() {
  const [files, setFiles] = React.useState<UploadFile[]>([
    {
      id: "1",
      name: "selected-file.pdf",
      status: "idle",
    },
    {
      id: "2",
      name: "design-system.zip",
      status: "uploading",
      progress: 64,
    },
    {
      id: "3",
      name: "market-research.pdf",
      status: "processing",
    },
    {
      id: "4",
      name: "financial-model.xlsx",
      status: "error",
    },
    {
      id: "5",
      name: "uploaded-report.pdf",
      status: "success",
      size: "1.8 MB",
    },
  ]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload
        files={files}
        onRemove={(id) =>
          setFiles((prev) => prev.filter((file) => file.id !== id))
        }
        onRetry={(id) => console.log("Retry:", id)}
      />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `files` | `UploadFile[]` | — | An array of upload file objects rendered by the component. |
| `files[].id` | `string` | — | Unique identifier used as the React key and callback reference. |
| `files[].name` | `string` | — | The filename displayed to the user. |
| `files[].status` | `"idle" \| "uploading" \| "processing" \| "success" \| "error"` | — | Controls the displayed icon, subtitle, and available actions. |
| `files[].progress` | `number` | — | Current upload percentage shown while uploading. |
| `files[].size` | `string` | — | Human-readable uploaded file size shown after completion. |
| `onRemove` | `(id: string) => void` | — | Callback fired when the remove button is clicked. |
| `onRetry` | `(id: string) => void` | — | Callback fired when the retry button is clicked for failed uploads. |
| `className` | `string` | — | Additional CSS classes applied to the upload container. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Upload.tsx`, `index.ts`

## Examples

- **Ready to Upload:** Displays a file waiting to be uploaded with the default idle state.
- **Uploading Progress:** Displays a file upload in progress with percentage completion.
- **Processing Document:** Shows a document after upload while it is being processed.
- **Upload Failed:** Displays an upload failure state with an optional retry action.
- **Upload Complete:** Displays a completed upload including the uploaded file size.

Interactive examples: [Upload documentation](/docs/component/upload).
