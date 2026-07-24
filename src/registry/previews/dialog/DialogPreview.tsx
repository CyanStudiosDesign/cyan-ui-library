"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function ProfileForm() {
  return (
    <div className="grid gap-4 px-6 py-4">
      <label className="grid gap-2 text-sm font-medium text-fg">
        Name
        <input
          className="focus-ring-visible h-10 rounded-radius border border-border bg-canvas px-3 font-normal"
          defaultValue="Pedro Duarte"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-fg">
        Username
        <input
          className="focus-ring-visible h-10 rounded-radius border border-border bg-canvas px-3 font-normal"
          defaultValue="@peduarte"
        />
      </label>
    </div>
  );
}

function ProfileDialogContent() {
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>
          Make changes to your profile, then save when you are finished.
        </DialogDescription>
      </DialogHeader>

      <ProfileForm />

      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <DialogClose asChild>
          <Button>Save changes</Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  );
}

export function DialogUncontrolledPreview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <ProfileDialogContent />
    </Dialog>
  );
}

export function DialogControlledPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="max-w-md text-center text-sm text-fg-muted">
        The parent owns the open state, so any application event can control the
        dialog.
      </p>

      <Button onClick={() => setOpen(true)}>Open controlled dialog</Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <ProfileDialogContent />
      </Dialog>
    </div>
  );
}

export function DialogArrangementsPreview() {
  return (
    <div className="flex w-full max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row">
      <DialogUncontrolledPreview />
      <DialogControlledPreview />
    </div>
  );
}
