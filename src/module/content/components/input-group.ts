import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex flex-col gap-4">
  {/* Leading Icon Search Layout */}
  <Inputgroup placeholder="Search active deployments..." />
  
  {/* Trailing Icon Password Layout */}
  <Inputinline placeholder="Enter configuration key" />
</div>`;

export const inputGroupDoc: ComponentDoc = {
  slug: "input-group",
  title: "Input",
  description:
    "A collection of specialized form input components providing pre-styled layouts for leading-icon searches and trailing-icon obscured data entries.",

  installation: {
    command: "cyan add input-group",
    manual: [
      "Copy the inputgroup and inputinline components into your components/ui directory.",
      "Ensure lucide-react is installed to support the vector generation of Search and EyeOff icons.",
    ],
  },

  usage: {
    importCode: `import { Inputgroup } from "@/components/ui/inputgroup";\nimport { Inputinline } from "@/components/ui/inputinline";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "form-inputs",
      title: "Input Variants",
      description: "Showcases both standard configurations—utilizing absolute padding layers to balance text baselines against positioned inline icons cleanly.",
      previewKey: "input-variants",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "Inputgroup.placeholder",
      type: "string",
      defaultValue: '"Search..."',
      description: "The background reference indicator text visible within the input window during zero-value empty states.",
    },
    {
      name: "Inputinline.placeholder",
      type: "string",
      defaultValue: '"Enter password"',
      description: "The background reference indicator text mapped onto the password input element.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Additional CSS utility classes merged directly onto the core HTML input tag via the cn() decorator.",
    },
  ],
};