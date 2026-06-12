"use client";
import React from "react";
;
import { Button } from "@/components/ui/buttons/Buttons";

export function ButtonDefaultPreview() {
  return <Button>Save Changes</Button>;
}

export function ButtonOutlinePreview() {
  return <Button variant="outline">Cancel</Button>;
}

export function ButtonDangerPreview() {
  return <Button variant="danger">Delete Account</Button>;
}

export function ButtonSizesPreview() {
  return (
    <div className="flex items-center gap-4">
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
  return <Button disabled>Disabled Action</Button>;
}