"use client";

import type { ReactNode } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./Dialog";

/**
 * Compatibility wrapper for the former fixed Modal component.
 * Prefer the composable Dialog primitives for new usage.
 */
export interface ModalProps {
  handleClose: () => void;
  children?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
}

export default function Modal({
  handleClose,
  children,
  title = "Edit profile",
  description = "Make changes, then save when you are finished.",
}: ModalProps) {
  return (
    <Dialog open onOpenChange={(open) => !open && handleClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {children ? <div className="px-6 py-4">{children}</div> : null}

        <DialogFooter>
          <DialogClose className="focus-ring-visible rounded-radius border border-border bg-surface px-4 py-2 text-sm font-medium text-fg hover:bg-subtle">
            Cancel
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
