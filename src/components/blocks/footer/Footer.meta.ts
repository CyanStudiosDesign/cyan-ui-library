import type { ComponentMeta } from "@/registry/types";

export const footerMeta: ComponentMeta = {
  "slug": "footer",
  "title": "Footer",
  "category": "blocks",
  "description": "A reusable footer block with responsive accordion link groups, desktop columns, a studio CTA card, social links, and legal navigation.",
  "installation": {
    "command": "cyan add footer",
    "manual": [
      "Copy the footer block folder into your local components/blocks directory.",
      "Ensure Accordion and the global token utilities are available in your project."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Footer } from \"@/components/blocks/footer\";",
    "exampleCode": "import { Footer } from \"@/components/blocks/footer\";\n\nexport default function FooterDemo() {\n  return <Footer />;\n}"
  },
  "composition": {
    "name": "Footer",
    "children": [
      {
        "name": "Logo"
      },
      {
        "name": "Mobile Accordion Columns"
      },
      {
        "name": "Desktop Link Columns"
      },
      {
        "name": "Studio Card"
      },
      {
        "name": "Social Links"
      },
      {
        "name": "Legal Links"
      }
    ]
  },
  "examples": [
    {
      "id": "default",
      "title": "Default Footer",
      "description": "A full footer with responsive link groups, social buttons, and legal links.",
      "demo": "FooterDefaultPreview",
      "code": "import { Footer } from \"@/components/blocks/footer\";\n\nexport default function FooterDemo() {\n  return <Footer />;\n}"
    },
    {
      "id": "custom",
      "title": "Custom Data",
      "description": "Pass custom columns, logo content, studio card data, and social links.",
      "demo": "FooterCustomPreview",
      "code": "import { Footer } from \"@/components/blocks/footer\";\n\nexport default function CustomFooterDemo() {\n  return (\n    <Footer\n      inverse\n      logo={<span className=\"font-semibold\">Cyan Experience</span>}\n      footerData={[\n        {\n          heading: \"Product\",\n          items: [\n            { title: \"Components\", link: \"/components\" },\n            { title: \"Docs\", link: \"/docs/introduction\" },\n          ],\n        },\n      ]}\n      studioCard={{\n        name: \"Studio\",\n        description: \"Interfaces and systems\",\n        link: \"/components\",\n      }}\n      iconsLink={{\n        linkedIn: \"https://linkedin.com\",\n        X: \"https://x.com\",\n      }}\n    />\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "inverse",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Flips the footer to the opposite theme token palette."
    },
    {
      "name": "inverted",
      "type": "boolean",
      "defaultValue": "undefined",
      "description": "Backward-compatible alias for inverse."
    },
    {
      "name": "logo",
      "type": "ReactNode",
      "defaultValue": "undefined",
      "description": "Custom logo content rendered in the left brand slot."
    },
    {
      "name": "logoSrc",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Image source for the logo. When omitted, a text fallback is rendered."
    },
    {
      "name": "columns / footerData",
      "type": "FooterColumn[]",
      "defaultValue": "default columns",
      "description": "Responsive link groups. footerData is supported as an alias from the original snippet."
    },
    {
      "name": "studioCard",
      "type": "{ name: string; description: string; link: string }",
      "defaultValue": "Cyan UI card",
      "description": "Large call-to-action card shown near the social links."
    },
    {
      "name": "socialLinks / iconsLink",
      "type": "{ linkedIn?: string; x?: string; X?: string; instagram?: string }",
      "defaultValue": "{}",
      "description": "Social profile links. iconsLink is supported as an alias from the original snippet."
    },
    {
      "name": "legalLinks",
      "type": "FooterLink[]",
      "defaultValue": "Privacy, Terms, License",
      "description": "Legal links rendered in the bottom row."
    },
    {
      "name": "fontClassName",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Optional font class for matching the source design without coupling the block to a framework font loader."
    },
    {
      "name": "headingFontClassName",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Optional font class applied to the studio card heading."
    },
    {
      "name": "linkComponent",
      "type": "React.ElementType",
      "defaultValue": "\"a\"",
      "description": "Overrides native navigation anchors with a router adapter that accepts href."
    },
    {
      "name": "copyrightText",
      "type": "string",
      "defaultValue": "current year copyright",
      "description": "Small copyright text rendered under the legal links."
    }
  ]
};
