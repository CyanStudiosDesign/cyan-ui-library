import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function InputDemo() {
  return (
    <div className="flex flex-col gap-4 max-w-sm">
      <Input placeholder="Search active deployments..." />
    </div>
  );
}`;

export const inputGroupDoc: ComponentDoc = {
  slug: "input-group",
  title: "Input",
  description:
    "A customizable text input component that supports floating structural icons, dynamic error states, and responsive scaling sizes.",

  installation: {
    command: "cyan add input-group",
    manual: [
      "Copy the input component file directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to pass icons into the input structure.",
    ],
  },

  usage: {
    importCode: `import { Input } from "@/components/ui/input-group/Inputgroup";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "input-group-default",
      title: "Default Search Field Input",
      description: "Standard state-controlled input block configured with a clean floating lookup glass icon indicator.",
      previewKey: "input-group-default",
      code: `import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input-group/Inputgroup";

export default function InputGroupDefaultDemo() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="w-full max-w-md p-4 flex items-center justify-center mx-auto">
      <Input 
        icon={Search} 
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search active deployments..." 
      />
    </div>
  );
}`,
    },
    {
      id: "input-variants",
      title: "Visual Background Themes",
      description: "Demonstrates individual theme options covering classic outline profiles, solid backdrop tints, or clear transparent ghost inputs.",
      previewKey: "input-variants",
      code: `import { Input } from "@/components/ui/input-group/Inputgroup";
import { Search, Mail, KeyRound } from "lucide-react";

export default function InputVariantsDemo() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* 1. Outline Variant (Default) */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Standard Outline Field</span>
        <Input variant="outline" icon={Search} placeholder="Search repositories..." />
      </div>

      {/* 2. Filled Variant */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Solid Subdued Fill</span>
        <Input variant="filled" icon={Mail} placeholder="Enter your email address" />
      </div>

      {/* 3. Ghost Variant */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Minimalist Backgroundless Frame</span>
        <Input variant="ghost" icon={KeyRound} placeholder="Enter configuration key..." />
      </div>
    </div>
  );
}`,
    },
    {
      id: "input-sizes-states",
      title: "Sizing Frameworks & Error Handling",
      description: "Displays separate vertical blocks testing compact sizing dimensions alongside validation alerts and disabled layout nodes.",
      previewKey: "input-sizes-states",
      code: `import { Input } from "@/components/ui/input-group/Inputgroup";
import { User, AlertCircle } from "lucide-react";

export default function InputSizesStatesDemo() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Height and Padding Scaling */}
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-fg-muted">Available Scaling Dimensions</span>
        <Input inputSize="sm" icon={User} placeholder="Small layout (sm)" />
        <Input inputSize="md" icon={User} placeholder="Medium layout (md)" />
        <Input inputSize="lg" icon={User} placeholder="Large layout (lg)" />
      </div>

      {/* Category 2: Validation Error Alerts & Locked Inputs */}
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-fg-muted">Validation & Interaction States</span>
        {/* Error Alert State */}
        <Input hasError icon={AlertCircle} placeholder="Invalid field entries discovered" />
        {/* Disabled Deactivated State */}
        <Input disabled icon={User} placeholder="Deactivated field content" />
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "icon",
      type: "LucideIcon",
      description:
        "Accepts a component reference from your icon library to render a clean indicator emblem pinned inside the field track.",
    },
    {
      name: "inputSize",
      type: '"sm" | "md" | "lg"',
      defaultValue: '"md"',
      description:
        "Controls overall box padding scales, font dimensions, outer corner tracking adjustments, and icon offsets.",
    },
    {
      name: "variant",
      type: '"outline" | "filled" | "ghost"',
      defaultValue: '"outline"',
      description:
        "Changes background layers and frame parameters, ranging from explicit borders, solid filled grids, or completely transparent backgrounds.",
    },
    {
      name: "hasError",
      type: "boolean",
      defaultValue: "false",
      description:
        "Swaps standard focus halos for a bold red validation layout color, automatically tinting both icons and background fills.",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Search..."',
      description:
        "The light text indicator displayed inside the field path while the value remains empty.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style rules passed directly onto the underlying HTML input tag wrapper using the standard cn() utility tool.",
    },
  ],
};