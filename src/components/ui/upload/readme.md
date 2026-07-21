# Upload

A file upload list component for React that displays upload progress, status, and per-item actions (retry, remove). Built with Tailwind CSS and [lucide-react](https://lucide.dev/) icons.

## Features

- Displays a list of files with status-specific icons and subtitles
- Supports five upload states: `idle`, `uploading`, `processing`, `success`, `error`
- Shows upload progress percentage while uploading
- Retry action for failed uploads
- Remove action for any file in the list
- Error state styling (red border/icon/text) for failed uploads

## Installation

This component depends on:

```bash
npm install lucide-react
```

It also expects a `cn` utility (typically a `clsx` + `tailwind-merge` helper) available at `@/lib/utils`. If you don't already have one:

```ts
// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## Usage

```tsx
import { Upload, type UploadFile } from "@/components/upload";

const files: UploadFile[] = [
  { id: "1", name: "invoice.pdf", status: "success", size: "1.2 MB" },
  { id: "2", name: "contract.docx", status: "uploading", progress: 42 },
  { id: "3", name: "photo.png", status: "error" },
];

export default function Example() {
  return (
    <Upload
      files={files}
      onRetry={(id) => console.log("retry", id)}
      onRemove={(id) => console.log("remove", id)}
    />
  );
}
```

## API

### `Upload`

| Prop        | Type                        | Required | Description                                  |
|-------------|-----------------------------|----------|-----------------------------------------------|
| `files`     | `UploadFile[]`               | Yes      | List of files to render.                      |
| `onRemove`  | `(id: string) => void`      | No       | Called when a file's remove button is clicked. |
| `onRetry`   | `(id: string) => void`      | No       | Called when a failed file's retry button is clicked. |
| `className` | `string`                    | No       | Additional classes applied to the list container. |

### `UploadFile`

| Field      | Type           | Required | Description                                      |
|------------|----------------|----------|---------------------------------------------------|
| `id`       | `string`       | Yes      | Unique identifier for the file.                    |
| `name`     | `string`       | Yes      | File name displayed in the list.                   |
| `status`   | `UploadStatus` | Yes      | Current upload state (see below).                  |
| `progress` | `number`       | No       | Upload progress percentage, shown when `status` is `"uploading"`. |
| `size`     | `string`       | No       | Human-readable file size, shown when `status` is `"success"`. |

### `UploadStatus`

```ts
type UploadStatus = "idle" | "uploading" | "processing" | "success" | "error";
```

| Status       | Icon           | Subtitle shown                          |
|--------------|----------------|-------------------------------------------|
| `idle`       | Clock          | "Ready to upload"                         |
| `uploading`  | Spinner        | "Uploading · {progress}%"                 |
| `processing` | Document       | "Processing document"                     |
| `success`    | Checkmark      | "Uploaded · {size}" (size shown if provided) |
| `error`      | Alert (red)    | "Upload failed. Try again."               |

## Notes

- This is a client component (`"use client"`) and is intended for use in Next.js App Router projects.
- The component only renders UI and calls the provided callbacks — it does not perform uploads itself. Wire `onRemove`/`onRetry` up to your own upload logic (e.g. re-triggering an API call or removing the file from state).
- The retry button only appears when `status` is `"error"`.