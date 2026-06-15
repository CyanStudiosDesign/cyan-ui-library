import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Sheet>
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-bold text-fg">Filter Configuration</h3>
      <p className="text-xs text-fg-muted mt-1">Refine and scope the metrics workspace collection parameters currently displayed on your active layout cards.</p>
    </div>
    
    <div className="space-y-3 pt-2">
      <div className="space-y-1">
        <label className="text-xs font-medium text-fg block">Environment Scope</label>
        <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
          <option>Production Edge Clusters</option>
          <option>Staging Core Sandboxes</option>
        </select>
      </div>
    </div>
  </div>
</Sheet>`;

export const sheetDoc: ComponentDoc = {
  slug: "sheet",
  title: "Sheet",
  description:
    "A side-anchored drawer container fixed to the viewport edge that transitions horizontally into view over an explicit backdrop masking sheet layer.",

  installation: {
    command: "cyan add sheet",
    manual: [
      "Copy the sheet component primitive file into your components/ui directory.",
      "Ensure your global layout variable tokens expose your default z-indices and opacity transitions smoothly.",
    ],
  },

  usage: {
    importCode: `import { Sheet } from "@/components/ui/sheet";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
  name: "Sheet",
  children: [
    { name: "SheetTrigger" },
    {
      name: "SheetContent",
      children: [
        {
          name: "SheetHeader",
          children: [
            { name: "SheetTitle" },
            { name: "SheetDescription" },
          ],
        },
        { name: "SheetFooter" },
      ],
    },
  ],
},

  examples: [
    {
      id: "side-drawer",
      title: "Default Side Sheet",
      description: "An isolated presentational side drawer layout triggered via standard internal state hooks, featuring an integrated overlay backdrop filter layer.",
      previewKey: "sheet-basic",
      code: defaultExampleCode,
    },
    {
      id: "side-right-drawer",
      title: "Right Side Sheet",
      description: "An isolated presentational side drawer layout triggered via standard internal state hooks, featuring an integrated overlay backdrop filter layer.",
      previewKey: "sheet-right-side",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "children",
      type: "React.ReactNode",
      description: "The primary structural child node elements or layout forms populated inside the animated sliding side panel wrapper.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Additional CSS class utility strings forwarded and merged onto the outermost panel frame box container via the cn() tool helper.",
    },
  ],
};