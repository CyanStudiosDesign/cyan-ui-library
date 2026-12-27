import type { ComponentMeta } from "@/registry/types";

export const avatarMeta: ComponentMeta = {
  "slug": "avatar",
  "title": "Avatar Profile",
  "category": "display",
  "description": "A circular profile picture holder that handles user photos. If a photo fails to load or is missing, it instantly displays clean text initials instead so your layout never looks broken.",
  "installation": {
    "command": "cyan ui avatar",
    "manual": [
      "Copy the avatar-profile component file into your local components/ui directory.",
      "Ensure the shared cn utility and global design tokens are available."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { AvatarProfile } from \"@/components/ui/avatar\";",
    "exampleCode": "export default function AvatarDemo() {\n  return (\n    <div className=\"flex w-full justify-center\">\n      <AvatarProfile\n        imageUrl=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80\"\n        imageAlt=\"User Profile\"\n        fallbackText=\"SP\"\n      />\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "boolean",
        "name": "showImage",
        "label": "Show Image",
        "defaultValue": true
      },
      {
        "type": "boolean",
        "name": "hoverWavy",
        "label": "Hover Wavy",
        "defaultValue": true
      },
      {
        "type": "text",
        "name": "fallbackText",
        "label": "Fallback Text",
        "defaultValue": "SP"
      },
      {
        "type": "select",
        "name": "size",
        "label": "Size",
        "defaultValue": "lg",
        "options": [
          ["sm", "Small"],
          ["md", "Medium"],
          ["lg", "Large"],
          ["xl", "Extra Large"]
        ]
      }
    ],
    "code": (values, importCode) => {
      const img =
        values.showImage === "false"
          ? ""
          : `\n  imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"`;
      return `${importCode}\n\n<AvatarProfile${img}\n  imageAlt="User Profile"\n  fallbackText="${values.fallbackText || "SP"}"\n  size="${values.size || "lg"}"\n/>`;
    }
  },
  "examples": [
    {
      "id": "avatar-default",
      "title": "Default Profile View",
      "description": "The standard base rendering layout wrapper for displaying user profile elements cleanly.",
      "demo": "AvatarDefaultPreview",
      "code": "import { AvatarProfile } from \"@/components/ui/avatar\";\n\nexport default function AvatarDefaultDemo() {\n  return (\n    <div className=\"flex w-full justify-center\">\n      <AvatarProfile\n        imageUrl=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80\"\n        imageAlt=\"User Profile\"\n        fallbackText=\"SP\"\n      />\n    </div>\n  );\n}"
    },
    {
      "id": "avatar-states",
      "title": "Profile Display States",
      "description": "A comprehensive view tracking side-by-side active images alongside triggered fallback states.",
      "demo": "AvatarDisplayStatesPreview",
      "code": "import { AvatarProfile } from \"@/components/ui/avatar\";\n\nexport default function AvatarStatesGroup() {\n  return (\n    <div className=\"flex items-center justify-center gap-6 flex-wrap w-full\">\n      {/* 1. Active Photo State */}\n      <div className=\"flex flex-col items-center gap-2\">\n        <span className=\"text-xs text-fg-muted\">With Photo</span>\n        <AvatarProfile\n          imageUrl=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80\"\n          imageAlt=\"User Profile\"\n          fallbackText=\"SP\"\n        />\n      </div>\n\n      {/* 2. Automatic Text Fallback State */}\n      <div className=\"flex flex-col items-center gap-2\">\n        <span className=\"text-xs text-fg-muted\">Fallback Triggered</span>\n        <AvatarProfile\n          imageUrl=\"https://invalid-link-example.com/broken-image.jpg\"\n          imageAlt=\"User Profile\"\n          fallbackText=\"JD\"\n        />\n      </div>\n\n      {/* 3. Empty String State */}\n      <div className=\"flex flex-col items-center gap-2\">\n        <span className=\"text-xs text-fg-muted\">No Photo Provided</span>\n        <AvatarProfile\n          imageUrl=\"\"\n          imageAlt=\"Guest User\"\n          fallbackText=\"?\"\n        />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "imageUrl",
      "type": "string",
      "description": "The web link or file path address pointing to the user's profile image."
    },
    {
      "name": "imageAlt",
      "type": "string",
      "description": "Alternative text describing the picture. Crucial for screen readers and accessibility tools."
    },
    {
      "name": "fallbackText",
      "type": "string",
      "description": "The letters or symbol (usually 1 to 3 initials) to show inside the circle if the photo breaks or isn't uploaded."
    },
    {
      "name": "hoverWavy",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enables a wavy spring scale animation on hover."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style rules passed onto the outer element wrapper to override structural sizing parameters."
    },
    {
      "name": "imageClassName",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom classes applied to the native image element."
    },
    {
      "name": "imageProps",
      "type": "React.ImgHTMLAttributes<HTMLImageElement>",
      "defaultValue": "undefined",
      "description": "Additional native image attributes."
    }
  ]
};
