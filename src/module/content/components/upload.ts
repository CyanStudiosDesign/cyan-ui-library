import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import * as React from "react";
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
}`;

export const uploadDoc: ComponentDoc = {
  slug: "upload",
  title: "Upload",
  description:
    "A reusable file upload list component supporting multiple upload states including ready, uploading, processing, success, and error with retry and remove actions.",

  installation: {
    command: "cyan add upload",
    manual: [
      "Copy the upload component into your local components/ui directory.",
      "Ensure lucide-react is installed for the default icons.",
      "Import the Upload component wherever file uploads need to be displayed.",
    ],
  },

  usage: {
    importCode: `import { Upload } from "@/components/ui/upload";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "upload-default",
      title: "Ready to Upload",
      description:
        "Displays a file waiting to be uploaded with the default idle state.",
      previewKey: "upload-default",
      code: `import { Upload } from "@/components/ui/upload";

const files = [
  {
    id: "1",
    name: "selected-file.pdf",
    status: "idle",
  },
];

export default function UploadDefaultDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}`,
    },
    {
      id: "upload-progress",
      title: "Uploading Progress",
      description:
        "Displays a file upload in progress with percentage completion.",
      previewKey: "upload-progress",
      code: `import { Upload } from "@/components/ui/upload";

const files = [
  {
    id: "1",
    name: "design-system.zip",
    status: "uploading",
    progress: 64,
  },
];

export default function UploadProgressDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}`,
    },
    {
      id: "upload-processing",
      title: "Processing Document",
      description:
        "Shows a document after upload while it is being processed.",
      previewKey: "upload-processing",
      code: `import { Upload } from "@/components/ui/upload";

const files = [
  {
    id: "1",
    name: "market-research.pdf",
    status: "processing",
  },
];

export default function UploadProcessingDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}`,
    },
    {
      id: "upload-error",
      title: "Upload Failed",
      description:
        "Displays an upload failure state with an optional retry action.",
      previewKey: "upload-error",
      code: `import { Upload } from "@/components/ui/upload";

const files = [
  {
    id: "1",
    name: "financial-model.xlsx",
    status: "error",
  },
];

export default function UploadErrorDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload
        files={files}
        onRetry={(id) => console.log(id)}
      />
    </div>
  );
}`,
    },
    {
      id: "upload-success",
      title: "Upload Complete",
      description:
        "Displays a completed upload including the uploaded file size.",
      previewKey: "upload-success",
      code: `import { Upload } from "@/components/ui/upload";

const files = [
  {
    id: "1",
    name: "uploaded-report.pdf",
    status: "success",
    size: "1.8 MB",
  },
];

export default function UploadSuccessDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "files",
      type: "UploadFile[]",
      description:
        "An array of upload file objects rendered by the component.",
    },
    {
      name: "files[].id",
      type: "string",
      description:
        "Unique identifier used as the React key and callback reference.",
    },
    {
      name: "files[].name",
      type: "string",
      description: "The filename displayed to the user.",
    },
    {
      name: "files[].status",
      type: `"idle" | "uploading" | "processing" | "success" | "error"`,
      description: "Controls the displayed icon, subtitle, and available actions.",
    },
    {
      name: "files[].progress",
      type: "number",
      description:
        "Current upload percentage shown while uploading.",
    },
    {
      name: "files[].size",
      type: "string",
      description:
        "Human-readable uploaded file size shown after completion.",
    },
    {
      name: "onRemove",
      type: "(id: string) => void",
      description:
        "Callback fired when the remove button is clicked.",
    },
    {
      name: "onRetry",
      type: "(id: string) => void",
      description:
        "Callback fired when the retry button is clicked for failed uploads.",
    },
    {
      name: "className",
      type: "string",
      description:
        "Additional CSS classes applied to the upload container.",
    },
  ],
};