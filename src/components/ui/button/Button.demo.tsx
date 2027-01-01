"use client";

import type { ComponentProps } from "react";
import type { SoundProfile } from "@/lib/sound-engine";
import { Button } from "./Button";

type ButtonVariant = NonNullable<ComponentProps<typeof Button>["variant"]>;
type ButtonSize = NonNullable<ComponentProps<typeof Button>["size"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (values.variant as ButtonVariant) || "primary";
  const size = (values.size as ButtonSize) || "md";
  const sound = (values.sound as SoundProfile) || "hush";

  return (
    <Button
      variant={variant}
      size={size}
      wavy={values.wavy === "true"}
      sound={sound}
      volume={0.2}
      disabled={values.disabled === "true"}
      aria-label={size === "icon" ? "Add project" : undefined}
    >
      {size === "icon" ? "＋" : "Save changes"}
    </Button>
  );
}

export function CoreVariants() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-4">
      <Button wavy variant="primary">Primary Action</Button>
      <Button wavy variant="outline">Outline Choice</Button>
      <Button wavy variant="ghost">Ghost Option</Button>
      <Button wavy variant="subtle">Subtle Box</Button>
    </div>
  );
}

export function SemanticVariants() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-4">
      <Button wavy variant="success">Approve Progress</Button>
      <Button wavy variant="warning">Review Warnings</Button>
      <Button wavy variant="info">Learn Details</Button>
      <Button wavy variant="danger">Delete Account</Button>
      <Button wavy variant="link">Read Terms</Button>
    </div>
  );
}

export function SizesAndStates() {
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button wavy size="sm">Small (sm)</Button>
        <Button wavy size="md">Medium (md)</Button>
        <Button wavy size="lg">Large (lg)</Button>
        <Button wavy size="icon" aria-label="Add project">
          ＋
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button wavy disabled variant="primary">
          Locked Main
        </Button>
        <Button wavy disabled variant="outline">
          Locked Outline
        </Button>
      </div>
    </div>
  );
}
