"use client";

import React from "react";
import { Button } from "@/components/ui/buttons/Buttons";

export function ButtonDefaultPreview() {
  return (
    <div className="flex w-full justify-center">
      <Button>Save Changes</Button>
    </div>
  );
}

export function ButtonOutlinePreview() {
  return (
    <div className="flex w-full justify-center">
      <Button variant="outline">Cancel</Button>
    </div>
  );
}

export function ButtonDangerPreview() {
  return (
    <div className="flex w-full justify-center">
      <Button variant="danger">Delete Account</Button>
    </div>
  );
}

export function ButtonSizesPreview() {
  return (
    <div className="flex items-center gap-4 justify-center w-full">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add item">
        ＋
      </Button>
    </div>
  );
}

export function ButtonDisabledPreview() {
  return (
    <div className="flex w-full justify-center">
      <Button disabled>Disabled Action</Button>
    </div>
  );
}

export function ButtonVariantsPreview() {
  return (
    <div className="flex flex-wrap items-center gap-4 justify-center w-full">
      <Button variant="primary">Primary</Button>
      <Button variant="link">Link</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function ButtonVariantsCorePreview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 w-full">
      <Button variant="primary">Primary Action</Button>
      <Button variant="outline">Outline Choice</Button>
      <Button variant="ghost">Ghost Option</Button>
      <Button variant="subtle">Subtle Box</Button>
    </div>
  );
}

export function ButtonVariantsSemanticPreview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 w-full">
      <Button variant="success">Approve Progress</Button>
      <Button variant="warning">Review Warnings</Button>
      <Button variant="info">Learn Details</Button>
      <Button variant="danger">Delete Account</Button>
      <Button variant="link">Read Terms</Button>
    </div>
  );
}

export function ButtonSizesStatesPreview() {
  return (
    <div className="flex flex-col gap-6 items-center w-full">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button size="sm">Small (sm)</Button>
        <Button size="md">Medium (md)</Button>
        <Button size="lg">Large (lg)</Button>
        <Button size="icon" aria-label="Add project">＋</Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button disabled variant="primary">Locked Main</Button>
        <Button disabled variant="outline">Locked Outline</Button>
      </div>
    </div>
  );
}