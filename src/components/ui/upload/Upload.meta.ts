import type { ComponentMeta } from "@/registry/types";

export const uploadMeta: ComponentMeta = {
  "slug": "upload",
  "title": "Upload",
  "category": "inputs",
  "description": "A reusable file upload list component supporting multiple upload states including ready, uploading, processing, success, and error with retry and remove actions.",
  "installation": {
    "command": "cyan add upload",
    "manual": [
      "Copy the upload component into your local components/ui directory.",
      "Ensure lucide-react is installed for the default icons.",
      "Import the Upload component wherever file uploads need to be displayed."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Upload } from \"@/components/ui/upload\";",
    "exampleCode": "import * as React from \"react\";\nimport { Upload, UploadFile } from \"@/components/ui/upload\";\n\nexport default function UploadDemo() {\n  const [files, setFiles] = React.useState<UploadFile[]>([\n    {\n      id: \"1\",\n      name: \"selected-file.pdf\",\n      status: \"idle\",\n    },\n    {\n      id: \"2\",\n      name: \"design-system.zip\",\n      status: \"uploading\",\n      progress: 64,\n    },\n    {\n      id: \"3\",\n      name: \"market-research.pdf\",\n      status: \"processing\",\n    },\n    {\n      id: \"4\",\n      name: \"financial-model.xlsx\",\n      status: \"error\",\n    },\n    {\n      id: \"5\",\n      name: \"uploaded-report.pdf\",\n      status: \"success\",\n      size: \"1.8 MB\",\n    },\n  ]);\n\n  return (\n    <div className=\"w-full max-w-lg mx-auto\">\n      <Upload\n        files={files}\n        onRemove={(id) =>\n          setFiles((prev) => prev.filter((file) => file.id !== id))\n        }\n        onRetry={(id) => console.log(\"Retry:\", id)}\n      />\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "upload-default",
      "title": "Ready to Upload",
      "description": "Displays a file waiting to be uploaded with the default idle state.",
      "demo": "UploadDefaultPreview",
      "code": "import { Upload } from \"@/components/ui/upload\";\n\nconst files = [\n  {\n    id: \"1\",\n    name: \"selected-file.pdf\",\n    status: \"idle\",\n  },\n];\n\nexport default function UploadDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-lg mx-auto\">\n      <Upload files={files} />\n    </div>\n  );\n}"
    },
    {
      "id": "upload-progress",
      "title": "Uploading Progress",
      "description": "Displays a file upload in progress with percentage completion.",
      "demo": "UploadProgressPreview",
      "code": "import { Upload } from \"@/components/ui/upload\";\n\nconst files = [\n  {\n    id: \"1\",\n    name: \"design-system.zip\",\n    status: \"uploading\",\n    progress: 64,\n  },\n];\n\nexport default function UploadProgressDemo() {\n  return (\n    <div className=\"w-full max-w-lg mx-auto\">\n      <Upload files={files} />\n    </div>\n  );\n}"
    },
    {
      "id": "upload-processing",
      "title": "Processing Document",
      "description": "Shows a document after upload while it is being processed.",
      "demo": "UploadProcessingPreview",
      "code": "import { Upload } from \"@/components/ui/upload\";\n\nconst files = [\n  {\n    id: \"1\",\n    name: \"market-research.pdf\",\n    status: \"processing\",\n  },\n];\n\nexport default function UploadProcessingDemo() {\n  return (\n    <div className=\"w-full max-w-lg mx-auto\">\n      <Upload files={files} />\n    </div>\n  );\n}"
    },
    {
      "id": "upload-error",
      "title": "Upload Failed",
      "description": "Displays an upload failure state with an optional retry action.",
      "demo": "UploadErrorPreview",
      "code": "import { Upload } from \"@/components/ui/upload\";\n\nconst files = [\n  {\n    id: \"1\",\n    name: \"financial-model.xlsx\",\n    status: \"error\",\n  },\n];\n\nexport default function UploadErrorDemo() {\n  return (\n    <div className=\"w-full max-w-lg mx-auto\">\n      <Upload\n        files={files}\n        onRetry={(id) => console.log(id)}\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "upload-success",
      "title": "Upload Complete",
      "description": "Displays a completed upload including the uploaded file size.",
      "demo": "UploadSuccessPreview",
      "code": "import { Upload } from \"@/components/ui/upload\";\n\nconst files = [\n  {\n    id: \"1\",\n    name: \"uploaded-report.pdf\",\n    status: \"success\",\n    size: \"1.8 MB\",\n  },\n];\n\nexport default function UploadSuccessDemo() {\n  return (\n    <div className=\"w-full max-w-lg mx-auto\">\n      <Upload files={files} />\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "files",
      "type": "UploadFile[]",
      "description": "An array of upload file objects rendered by the component."
    },
    {
      "name": "files[].id",
      "type": "string",
      "description": "Unique identifier used as the React key and callback reference."
    },
    {
      "name": "files[].name",
      "type": "string",
      "description": "The filename displayed to the user."
    },
    {
      "name": "files[].status",
      "type": "\"idle\" | \"uploading\" | \"processing\" | \"success\" | \"error\"",
      "description": "Controls the displayed icon, subtitle, and available actions."
    },
    {
      "name": "files[].progress",
      "type": "number",
      "description": "Current upload percentage shown while uploading."
    },
    {
      "name": "files[].size",
      "type": "string",
      "description": "Human-readable uploaded file size shown after completion."
    },
    {
      "name": "onRemove",
      "type": "(id: string) => void",
      "description": "Callback fired when the remove button is clicked."
    },
    {
      "name": "onRetry",
      "type": "(id: string) => void",
      "description": "Callback fired when the retry button is clicked for failed uploads."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Additional CSS classes applied to the upload container."
    }
  ]
};
