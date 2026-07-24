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
    error: <AlertCircle className="h-6 w-6 text-red-500" />,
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
        "flex items-center gap-4 rounded-2xl border bg-background p-4",
        file.status === "error"
          ? "border-destructive"
          : "border-border"
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
        {icon}
      </div>

      <div className="flex-1">
        <p className="font-medium">{file.name}</p>
        <p
          className={cn(
            "text-sm text-muted-foreground",
            file.status === "error" && "text-destructive"
          )}
        >
          {subtitle}
        </p>
      </div>

      {file.status === "error" && (
        <button onClick={() => onRetry?.(file.id)}>
          <RotateCcw className="h-5 w-5" />
        </button>
      )}

      <button onClick={() => onRemove?.(file.id)}>
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}