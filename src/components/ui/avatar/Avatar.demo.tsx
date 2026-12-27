"use client";

import { AvatarProfile } from "./index";

export {
  AvatarDefaultPreview,
  AvatarDisplayStatesPreview,
} from "@/registry/previews/avatar/AvatarPreview";

const SIZE_CLASSES: Record<string, string> = {
  sm: "!w-12 !h-12 text-xs",
  md: "!w-16 !h-16 text-sm",
  lg: "!w-24 !h-24 text-lg",
  xl: "!w-32 !h-32 text-2xl",
};

export function Playground({ values }: { values: Record<string, string> }) {
  const showImage = values.showImage !== "false";
  const hoverWavy = values.hoverWavy !== "false";
  const fallbackText = values.fallbackText || "SP";
  const sizeClass = SIZE_CLASSES[values.size || "lg"] ?? SIZE_CLASSES.lg;

  return (
    <div className="flex items-center justify-center gap-6">
      <AvatarProfile
        imageUrl={
          showImage
            ? "/images/avatars/avatar-1.png"
            : ""
        }
        imageAlt="User Profile"
        fallbackText={fallbackText}
        hoverWavy={hoverWavy}
        className={sizeClass}
      />
      <AvatarProfile
        imageUrl=""
        imageAlt="Fallback"
        fallbackText={fallbackText}
        hoverWavy={hoverWavy}
        className={sizeClass}
      />
    </div>
  );
}
