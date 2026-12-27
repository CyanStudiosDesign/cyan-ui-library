import type { ComponentMeta } from "@/registry/types";

export const breadcrumbMeta: ComponentMeta = {
  "slug": "breadcrumb",
  "title": "Breadcrumb",
  "category": "navigation",
  "description": "A lightweight, accessible, and composable breadcrumb navigation system following a compound component architecture to display hierarchical page paths cleanly.",
  "installation": {
    "command": "cyan ui breadcrumb",
    "manual": [
      "Install the structural layout packages by running: npm install @radix-ui/react-slot lucide-react",
      "Copy the breadcrumb component file directly into your local components/ui directory.",
      "Verify that your design system colors correctly expose text-link, text-fg, and focus-ring-visible attributes."
    ]
  },
  "dependencies": {
    "packages": [
      "@radix-ui/react-slot",
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import {\n  Breadcrumb,\n  BreadcrumbList,\n  BreadcrumbItem,\n  BreadcrumbLink,\n  BreadcrumbPage,\n  BreadcrumbSeparator,\n  BreadcrumbEllipsis,\n} from \"@/components/ui/breadcrumb\";",
    "exampleCode": "export default function BreadcrumbDemo() {\n  return (\n    <Breadcrumb>\n      <BreadcrumbList>\n        <BreadcrumbItem>\n          <BreadcrumbLink href=\"/\">\n            Home\n          </BreadcrumbLink>\n        </BreadcrumbItem>\n        <BreadcrumbSeparator />\n        <BreadcrumbItem>\n          <BreadcrumbPage>\n            Dashboard\n          </BreadcrumbPage>\n        </BreadcrumbItem>\n      </BreadcrumbList>\n    </Breadcrumb>\n  );\n}"
  },
  "composition": {
    "name": "Breadcrumb",
    "children": [
      {
        "name": "BreadcrumbList",
        "children": [
          {
            "name": "BreadcrumbItem",
            "children": [
              {
                "name": "BreadcrumbLink"
              }
            ]
          },
          {
            "name": "BreadcrumbSeparator"
          },
          {
            "name": "BreadcrumbItem",
            "children": [
              {
                "name": "BreadcrumbPage"
              }
            ]
          }
        ]
      }
    ]
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "separator",
        "label": "Separator",
        "defaultValue": "chevron",
        "options": [
          ["chevron", "Chevron"],
          ["slash", "Slash (/)"],
          ["dot", "Dot (•)"],
          ["arrow", "Arrow (→)"]
        ]
      },
      {
        "type": "range",
        "name": "maxItems",
        "label": "Max Visible Items",
        "defaultValue": 2,
        "min": 2,
        "max": 5,
        "step": 1
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.separator && values.separator !== "chevron"
          ? `separator="${values.separator}"`
          : "",
        values.maxItems && values.maxItems !== "3"
          ? `maxItems={${values.maxItems}}`
          : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Breadcrumb\n  items={[\n    { label: "Home", href: "/" },\n    { label: "Workspace", href: "/workspace" },\n    { label: "Design System", href: "/design" },\n    { label: "Components", href: "/components" },\n    { label: "Breadcrumb" },\n  ]}${props ? `\n  ${props}` : ""}\n/>`;
    }
  },
  "examples": [
    {
      "id": "complete-tree",
      "title": "Auto-Collapsed Path with Dropdown",
      "description": "Automatically collapses intermediate items into an interactive ellipsis dropdown when the path exceeds maxItems.",
      "demo": "BreadcrumbCompletePreview",
      "code": "import { Breadcrumb } from \"@/components/ui/breadcrumb\";\n\nexport default function CompleteBreadcrumbDemo() {\n  return (\n    <Breadcrumb\n      maxItems={3}\n      items={[\n        { label: \"Home\", href: \"/\" },\n        { label: \"Workspace\", href: \"/workspace\" },\n        { label: \"Design System\", href: \"/design\" },\n        { label: \"Components\", href: \"/components\" },\n        { label: \"Breadcrumb\" },\n      ]}\n    />\n  );\n}"
    },
    {
      "id": "collapsed-tree",
      "title": "Slash Separator",
      "description": "Uses a custom slash separator while keeping automatic ellipsis dropdown collapsing.",
      "demo": "BreadcrumbCollapsedPreview",
      "code": "import { Breadcrumb } from \"@/components/ui/breadcrumb\";\n\nexport default function SlashBreadcrumbDemo() {\n  return (\n    <Breadcrumb\n      separator=\"slash\"\n      maxItems={3}\n      items={[\n        { label: \"Home\", href: \"/\" },\n        { label: \"Workspace\", href: \"/workspace\" },\n        { label: \"Components\", href: \"/components\" },\n        { label: \"Breadcrumb\" },\n      ]}\n    />\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "items",
      "type": "Array<{ label: ReactNode; href?: string }>",
      "description": "Declarative breadcrumb items. Automatically collapses middle items into a Dropdown when count exceeds maxItems."
    },
    {
      "name": "maxItems",
      "type": "number",
      "defaultValue": "3",
      "description": "Maximum visible items before intermediate items collapse into an interactive ellipsis dropdown."
    },
    {
      "name": "separator",
      "type": "\"chevron\" | \"slash\" | \"dot\" | \"arrow\" | ReactNode",
      "defaultValue": "\"chevron\"",
      "description": "Separator icon or character rendered between breadcrumb items."
    },
    {
      "name": "BreadcrumbLink.asChild",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When active, swaps the base anchor primitive tag framework out for a Radix Slot layer to pass custom layout rules and parameters straight onto custom router links."
    },
    {
      "name": "BreadcrumbSeparator.children",
      "type": "React.ReactNode",
      "description": "Optional slot property used to replace the default vector chevron indicator graphics with custom characters, symbols, or text separators."
    },
    {
      "name": "BreadcrumbList.className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style class string parameter appended onto the internal ordered list wrapper element to configure custom wrapping behaviors, paddings, or grid adjustments."
    }
  ]
};
