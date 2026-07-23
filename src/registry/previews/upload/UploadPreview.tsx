"use client";

import * as React from "react";
import { Upload, UploadFile } from "@/components/ui/upload/Upload";

export function UploadDefaultPreview() {
  const [files] = React.useState<UploadFile[]>([
    {
      id: "1",
      name: "selected-file.pdf",
      status: "idle",
    },
  ]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}

export function UploadProgressPreview() {
  const [files] = React.useState<UploadFile[]>([
    {
      id: "1",
      name: "design-system.zip",
      status: "uploading",
      progress: 64,
    },
  ]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}

export function UploadProcessingPreview() {
  const [files] = React.useState<UploadFile[]>([
    {
      id: "1",
      name: "market-research.pdf",
      status: "processing",
    },
  ]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}

export function UploadErrorPreview() {
  const [files, setFiles] = React.useState<UploadFile[]>([
    {
      id: "1",
      name: "financial-model.xlsx",
      status: "error",
    },
  ]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload
        files={files}
        onRetry={(id) => console.log("Retry", id)}
        onRemove={(id) =>
          setFiles((prev) => prev.filter((file) => file.id !== id))
        }
      />
    </div>
  );
}

export function UploadSuccessPreview() {
  const [files] = React.useState<UploadFile[]>([
    {
      id: "1",
      name: "uploaded-report.pdf",
      status: "success",
      size: "1.8 MB",
    },
  ]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <Upload files={files} />
    </div>
  );
}

export function UploadAllStatesPreview() {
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
        onRetry={(id) => console.log("Retry", id)}
        onRemove={(id) =>
          setFiles((prev) => prev.filter((file) => file.id !== id))
        }
      />
    </div>
  );
}