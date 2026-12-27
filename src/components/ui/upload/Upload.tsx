"use client";

import * as React from "react";
import {
  AlertCircle,
  Check,
  Clock3,
  FileText,
  LoaderCircle,
  RotateCcw,
  X,
} from "lucide-react";

import { Transition } from "@/lib/animate";
import { cn } from "@/lib/cn";

export type UploadStatus =
  | "idle"
  | "uploading"
  | "processing"
  | "success"
  | "error";

export interface UploadFile {
  id: string;
  name: string;
  status: UploadStatus;
  progress?: number;
  size?: string;
}

export interface UploadProps {
  files: UploadFile[];
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
  className?: string;
}

export function Upload({
  files,
  onRemove,
  onRetry,
  className,
}: UploadProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {files.map((file) => (
        <UploadItem
          key={file.id}
          file={file}
          onRemove={onRemove}
          onRetry={onRetry}
        />
      ))}
    </div>
  );
}

export interface UploadItemProps {
  file: UploadFile;
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
}

function UploadItem({
  file,
  onRemove,
  onRetry,
}: UploadItemProps) {
  const icon = {
    idle: <Clock3 className="h-6 w-6" />,
    uploading: (
      <LoaderCircle className="h-6 w-6 animate-spin" />
    ),
    processing: <FileText className="h-6 w-6" />,
    success: <Check className="h-6 w-6" />,
    error: <AlertCircle className="h-6 w-6 text-danger" />,
  }[file.status];

  const subtitle = {
    idle: "Ready to upload",
    uploading: `Uploading · ${file.progress ?? 0}%`,
    processing: "Processing document",
    success: `Uploaded${file.size ? ` · ${file.size}` : ""}`,
    error: "Upload failed. Try again.",
  }[file.status];

  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-2xl border bg-background p-4 transition-colors duration-500 ease-out",
        file.status === "error"
          ? "border-danger"
          : "border-border"
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
        <Transition key={file.status} show type="fade" duration={320} initialState>
          {icon}
        </Transition>
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{file.name}</p>
        <Transition key={`${file.status}-sub`} show type="fade" duration={320} initialState>
          <p
            className={cn(
              "text-sm text-fg-muted transition-colors duration-300",
              file.status === "error" && "text-danger"
            )}
          >
            {subtitle}
          </p>
        </Transition>
      </div>

      <Transition show={file.status === "error"} type="fade" duration={260} unmountOnExit>
        <button type="button" onClick={() => onRetry?.(file.id)} className="text-fg-muted hover:text-fg transition-colors">
          <RotateCcw className="h-5 w-5" />
        </button>
      </Transition>

      <button type="button" onClick={() => onRemove?.(file.id)} className="text-fg-muted hover:text-fg transition-colors">
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}