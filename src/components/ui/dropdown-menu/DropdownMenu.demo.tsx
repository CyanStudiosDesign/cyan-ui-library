"use client";

import type { ComponentProps } from "react";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownShortcut,
  DropdownSub,
  DropdownTrigger,
} from "./DropDownMenu";

export {
  DropdownDefaultPreview,
  DropdownStandardPreview,
} from "@/registry/previews/dropdown-menu/DropdownMenuPreview";

type Material = NonNullable<ComponentProps<typeof Dropdown>["material"]>;
type Size = NonNullable<ComponentProps<typeof DropdownTrigger>["size"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  const effect = values.effect !== "false";
  const glass = values.glass !== "false";
  const material = (values.material as Material) || "clear";
  const size = (values.size as Size) || "md";
  const tint = Number(values.tint ?? "0.55");
  const frost = Number(values.frost ?? "0.4");
  const refraction = Number(values.refraction ?? "1");
  const reflection = Number(values.reflection ?? "1");

  return (
    <div className="flex min-h-64 w-full items-start justify-center pt-6">
      <Dropdown
        effect={effect}
        glass={glass}
        material={material}
        tint={Number.isFinite(tint) ? tint : 0.55}
        frost={Number.isFinite(frost) ? frost : 0.4}
        refraction={Number.isFinite(refraction) ? refraction : 1}
        reflection={Number.isFinite(reflection) ? reflection : 1}
      >
        <DropdownTrigger size={size}>Account Settings</DropdownTrigger>
        <DropdownContent>
          <DropdownLabel>My Account</DropdownLabel>
          <DropdownItem>Profile</DropdownItem>
          <DropdownItem>
            Settings
            <DropdownShortcut>⌘S</DropdownShortcut>
          </DropdownItem>
          <DropdownSeparator />
          <DropdownSub label="Team Matrix">
            <DropdownItem>Members</DropdownItem>
            <DropdownItem>Permissions</DropdownItem>
          </DropdownSub>
          <DropdownSeparator />
          <DropdownItem className="text-danger hover:bg-danger-subtle">
            Logout
          </DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
}
