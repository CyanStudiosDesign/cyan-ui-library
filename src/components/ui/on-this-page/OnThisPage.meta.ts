import type { ComponentMeta } from "@/registry/types";

export const onThisPageMeta: ComponentMeta = {
  "slug": "on-this-page",
  "title": "On This Page",
  "category": "navigation",
  "isNew": true,
  "gridSpan": "2x2",
  "description": "A section navigator with springy markers that follow the article as you scroll.",
  "installation": {
    "manual": [
      "Copy src/components/ui/on-this-page and use Cyan’s theme tokens."
    ]
  },
  "dependencies": {
    "peerDependencies": [
      "react"
    ]
  },
  "usage": {
    "importCode": "import { OnThisPage } from \"@/components/ui/on-this-page\";",
    "exampleCode": "const sections = [\n  { id: \"overview\", title: \"Overview\" },\n  { id: \"materials\", title: \"Materials\" },\n];\n\n<OnThisPage sections={sections} />\n<section id=\"overview\" className=\"scroll-mt-24\">Project overview</section>\n<section id=\"materials\" className=\"scroll-mt-24\">Materials and finishes</section>"
  },
  "examples": [
    {
      "id": "reading-room",
      "title": "Reading room project",
      "description": "Scroll the sample article or jump to a section from the rail.",
      "demo": "OnThisPageDefaultPreview",
      "code": "const sections = [\n  { id: \"overview\", title: \"Overview\" },\n  { id: \"materials\", title: \"Materials\" },\n];\n\n<OnThisPage sections={sections} />\n<section id=\"overview\" className=\"scroll-mt-24\">Project overview</section>\n<section id=\"materials\" className=\"scroll-mt-24\">Materials and finishes</section>"
    }
  ],
  "props": [
    {
      "name": "sections",
      "type": "readonly PageSection[]",
      "description": "Ordered list of section IDs and titles. Match each ID to an element in the article."
    },
    {
      "name": "title",
      "type": "string",
      "defaultValue": "\"On this page\"",
      "description": "Heading and accessible name of the navigation."
    },
    {
      "name": "scrollRootId",
      "type": "string",
      "description": "ID of a dedicated scroll container, when the article scrolls inside a panel."
    },
    {
      "name": "offset",
      "type": "number",
      "defaultValue": "88",
      "description": "Top inset in pixels for deciding when a section is active."
    },
    {
      "name": "showNumbers",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Show a section number beside each label."
    },
    {
      "name": "lineWidth",
      "type": "number",
      "defaultValue": "32",
      "description": "Length of the selected line in pixels. Hovered and nearby lines use a portion of that width."
    },
    {
      "name": "updateHash",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Write the clicked section to the URL hash. Disable it for an embedded demo."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Classes applied to the navigation element."
    }
  ]
};
