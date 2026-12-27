"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Transition } from "@/lib/animate";
import { Upload, UploadFile } from "@/components/ui/upload";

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
  const [runId, setRunId] = React.useState(0);
  const [showReset, setShowReset] = React.useState(false);
  const [files, setFiles] = React.useState<UploadFile[]>([
    { id: "1", name: "design-system.zip", status: "idle" },
    { id: "2", name: "financial-model.xlsx", status: "idle" },
  ]);

  React.useEffect(() => {
    setShowReset(false);
    setFiles([
      { id: "1", name: "design-system.zip", status: "idle" },
      { id: "2", name: "financial-model.xlsx", status: "idle" },
    ]);

    const timers: number[] = [];
    const schedule = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    schedule(800, () => {
      setFiles([
        { id: "1", name: "design-system.zip", status: "uploading", progress: 28 },
        { id: "2", name: "financial-model.xlsx", status: "uploading", progress: 42 },
      ]);
    });

    schedule(1600, () => {
      setFiles([
        { id: "1", name: "design-system.zip", status: "uploading", progress: 65 },
        { id: "2", name: "financial-model.xlsx", status: "error" },
      ]);
    });

    schedule(2400, () => {
      setFiles([
        { id: "1", name: "design-system.zip", status: "processing" },
        { id: "2", name: "financial-model.xlsx", status: "error" },
      ]);
    });

    schedule(3400, () => {
      setFiles([
        { id: "1", name: "design-system.zip", status: "success", size: "1.8 MB" },
        { id: "2", name: "financial-model.xlsx", status: "error" },
      ]);
    });

    schedule(4900, () => {
      setShowReset(true);
    });

    return () => timers.forEach(window.clearTimeout);
  }, [runId]);

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-3">
      <Upload
        files={files}
        onRetry={(id) =>
          setFiles((prev) =>
            prev.map((f) =>
              f.id === id ? { ...f, status: "uploading", progress: 45 } : f,
            ),
          )
        }
        onRemove={(id) =>
          setFiles((prev) => prev.filter((file) => file.id !== id))
        }
      />

      <div className="flex justify-center min-h-8">
        <Transition show={showReset} type="fade" duration={220} unmountOnExit>
          <button
            type="button"
            onClick={() => setRunId((r) => r + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted transition-colors hover:bg-subtle hover:text-fg focus-ring-visible"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </Transition>
      </div>
    </div>
  );
}