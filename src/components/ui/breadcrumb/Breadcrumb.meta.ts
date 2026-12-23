import type { ComponentMeta } from "@/registry/types";

export const breadcrumbMeta: ComponentMeta = {
  "slug": "breadcrumb",
  "title": "Breadcrumb",
  "category": "navigation",
  "description": "A lightweight, accessible, and composable breadcrumb navigation system following a compound component architecture to display hierarchical page paths cleanly.",
  "installation": {
    "command": "cyan add breadcrumb",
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
  "examples": [
    {
      "id": "complete-tree",
      "title": "Multi-Level Complete Path",
      "description": "A standard navigation stream demonstrating multiple layout items linked in sequence to represent an explicit product path structure.",
      "demo": "BreadcrumbCompletePreview",
      "code": "import {\n  Breadcrumb,\n  BreadcrumbList,\n  BreadcrumbItem,\n  BreadcrumbLink,\n  BreadcrumbPage,\n  BreadcrumbSeparator,\n} from \"@/components/ui/breadcrumb\";\n\nexport default function CompleteBreadcrumbDemo() {\n  return (\n    <Breadcrumb>\n      <BreadcrumbList>\n        <BreadcrumbItem>\n          <BreadcrumbLink href=\"/\">Home</BreadcrumbLink>\n        </BreadcrumbItem>\n        <BreadcrumbSeparator />\n        <BreadcrumbItem>\n          <BreadcrumbLink href=\"/products\">Products</BreadcrumbLink>\n        </BreadcrumbItem>\n        <BreadcrumbSeparator />\n        <BreadcrumbItem>\n          <BreadcrumbPage>MacBook Pro</BreadcrumbPage>\n        </BreadcrumbItem>\n      </BreadcrumbList>\n    </Breadcrumb>\n  );\n}"
    },
    {
      "id": "collapsed-tree",
      "title": "Collapsed Paths and Custom Separators",
      "description": "A compressed navigation tree arrangement utilizing an ellipsis spacer panel element alongside custom text separators to handle deep layouts safely.",
      "demo": "BreadcrumbCollapsedPreview",
      "code": "import {\n  Breadcrumb,\n  BreadcrumbList,\n  BreadcrumbItem,\n  BreadcrumbLink,\n  BreadcrumbPage,\n  BreadcrumbSeparator,\n  BreadcrumbEllipsis,\n} from \"@/components/ui/breadcrumb\";\n\nexport default function CollapsedBreadcrumbDemo() {\n  return (\n    <Breadcrumb>\n      <BreadcrumbList>\n        <BreadcrumbItem>\n          <BreadcrumbLink href=\"/\">Home</BreadcrumbLink>\n        </BreadcrumbItem>\n        <BreadcrumbSeparator>/</BreadcrumbSeparator>\n        <BreadcrumbEllipsis />\n        <BreadcrumbSeparator>/</BreadcrumbSeparator>\n        <BreadcrumbItem>\n          <BreadcrumbPage>Settings</BreadcrumbPage>\n        </BreadcrumbItem>\n      </BreadcrumbList>\n    </Breadcrumb>\n  );\n}"
    },
    {
      "id": "aschild-linkage",
      "title": "Custom Router Link Integration",
      "description": "Demonstrates slot forwarding mechanics with a custom router-compatible link component.",
      "demo": "BreadcrumbAsChildPreview",
      "code": "import {\n  Breadcrumb,\n  BreadcrumbList,\n  BreadcrumbItem,\n  BreadcrumbLink,\n  BreadcrumbPage,\n  BreadcrumbSeparator,\n} from \"@/components/ui/breadcrumb\";\nimport { forwardRef } from \"react\";\n\nconst RouterLink = forwardRef(function RouterLink(props, ref) {\n  return <a ref={ref} {...props} />;\n});\n\nexport default function AsChildBreadcrumbDemo() {\n  return (\n    <Breadcrumb>\n      <BreadcrumbList>\n        <BreadcrumbItem>\n          <BreadcrumbLink asChild>\n            <RouterLink href=\"/dashboard\">Dashboard</RouterLink>\n          </BreadcrumbLink>\n        </BreadcrumbItem>\n        <BreadcrumbSeparator>→</BreadcrumbSeparator>\n        <BreadcrumbItem>\n          <BreadcrumbPage>System Overrides</BreadcrumbPage>\n        </BreadcrumbItem>\n      </BreadcrumbList>\n    </Breadcrumb>\n  );\n}"
    }
  ],
  "props": [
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
