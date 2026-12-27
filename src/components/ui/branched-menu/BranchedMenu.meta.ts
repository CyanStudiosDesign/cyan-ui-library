import type { ComponentMeta } from "@/registry/types";

export const branchedMenuMeta: ComponentMeta = {
  "slug": "branched-menu",
  "title": "Branched Menu",
  "category": "navigation",
  "isNew": true,
  "gridSpan": "2x1",
  "description": "Collapsible sections with a selection line that follows the active row.",
  "installation": {
    "manual": [
      "Copy src/components/ui/branched-menu and use Cyan’s theme tokens."
    ]
  },
  "dependencies": {
    "peerDependencies": [
      "react"
    ]
  },
  "usage": {
    "importCode": "import { BranchedMenu } from \"@/components/ui/branched-menu\";",
    "exampleCode": "<BranchedMenu />"
  },
  "examples": [
    {
      "id": "branched-menu-default",
      "title": "Default menu",
      "demo": "BranchedMenuDefaultPreview",
      "code": "<BranchedMenu />"
    }
  ],
  "props": [
    {
      "name": "activeValue",
      "type": "string",
      "description": "Controls the active value. Changing it opens the section that contains the value."
    },
    {
      "name": "BranchedMenuChild.href",
      "type": "string",
      "description": "Render a child as a navigation link."
    },
    {
      "name": "onLinkClick",
      "type": "(event: MouseEvent<HTMLAnchorElement>, item: BranchedMenuChild) => void",
      "description": "Intercept an ordinary link click for client-side navigation."
    },
    {
      "name": "items",
      "type": "readonly BranchedMenuItem[]",
      "defaultValue": "Demo sections",
      "description": "Sections and selectable rows. Child rows can include React icons."
    },
    {
      "name": "defaultOpen",
      "type": "number | readonly number[]",
      "defaultValue": "1",
      "description": "Index or indices of sections open on mount."
    },
    {
      "name": "defaultActive",
      "type": "string",
      "defaultValue": "\"buttons\"",
      "description": "Initially selected row value."
    },
    {
      "name": "onSelect",
      "type": "(value: string, item: BranchedMenuChild | BranchedMenuItem) => void",
      "description": "Runs when the selected row changes."
    },
    {
      "name": "onToggle",
      "type": "(index: number, open: boolean) => void",
      "description": "Runs when a section opens or closes."
    },
    {
      "name": "color",
      "type": "string",
      "defaultValue": "var(--color-fg)",
      "description": "Menu text color."
    },
    {
      "name": "accentColor",
      "type": "string",
      "defaultValue": "var(--color-fg)",
      "description": "Active row and selection line color."
    },
    {
      "name": "lineColor",
      "type": "string",
      "defaultValue": "Theme blend",
      "description": "Color of the resting trunk and branches."
    },
    {
      "name": "width",
      "type": "number",
      "defaultValue": "300",
      "description": "Menu width in pixels."
    },
    {
      "name": "rowHeight",
      "type": "number",
      "defaultValue": "40",
      "description": "Row height in pixels."
    },
    {
      "name": "indent",
      "type": "number",
      "defaultValue": "34",
      "description": "Width of the child branch in pixels."
    },
    {
      "name": "trunk",
      "type": "number",
      "defaultValue": "16",
      "description": "Spacing between the trunk and the section button, in pixels."
    },
    {
      "name": "radius",
      "type": "number",
      "defaultValue": "Theme radius",
      "description": "Row corner radius in pixels."
    },
    {
      "name": "lineWidth",
      "type": "number",
      "defaultValue": "2",
      "description": "Line thickness in pixels."
    },
    {
      "name": "fontSize",
      "type": "number",
      "defaultValue": "15",
      "description": "Text size in pixels."
    },
    {
      "name": "drawDuration",
      "type": "number",
      "defaultValue": "180",
      "description": "Selection line travel time in milliseconds."
    },
    {
      "name": "foldDuration",
      "type": "number",
      "defaultValue": "220",
      "description": "Collapse and expand time in milliseconds."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Classes passed to the root."
    }
  ]
};
