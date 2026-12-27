import type { ComponentMeta } from "@/registry/types";

export const alertMeta: ComponentMeta = {
  "slug": "alert",
  "title": "Alert",
  "category": "feedback",
  "gridSpan": "1x2",
  "description": "A callout banner designed to highlight critical updates, quick system logs, errors, or feedback messages that demand a user's notice.",
  "installation": {
    "command": "cyan ui alert",
    "manual": [
      "Install the icon library by running: npm install lucide-react",
      "Copy the Alert.tsx file directly into your local components/ui folder."
    ]
  },
  "dependencies": {
    "packages": [
      "lucide-react"
    ]
  },
  "usage": {
    "importCode": "import Alert, { \n  AlertIcon, \n  AlertTitle, \n  AlertDescription, \n  AlertAction \n} from \"@/components/ui/alert\";",
    "exampleCode": "export default function AlertDemo() {\n  return (\n    <Alert severity=\"info\" variant=\"outline\">\n      <AlertIcon />\n      <AlertTitle>\n        Update notice\n        <AlertDescription>\n          A brand new version of this application is ready for download.\n        </AlertDescription>\n      </AlertTitle>\n    </Alert>\n  );\n}"
  },
  "composition": {
    "name": "Alert",
    "children": [
      {
        "name": "AlertIcon"
      },
      {
        "name": "AlertTitle",
        "children": [
          {
            "name": "AlertDescription"
          }
        ]
      },
      {
        "name": "AlertAction"
      }
    ]
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "severity",
        "label": "Severity",
        "defaultValue": "info",
        "options": [
          ["info", "Info"],
          ["success", "Success"],
          ["warning", "Warning"],
          ["error", "Error"]
        ]
      },
      {
        "type": "select",
        "name": "variant",
        "label": "Variant",
        "defaultValue": "subtle",
        "options": [
          ["subtle", "Subtle"],
          ["solid", "Solid"],
          ["outline", "Outline"]
        ]
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.severity && values.severity !== "info" ? `severity="${values.severity}"` : "",
        values.variant && values.variant !== "subtle" ? `variant="${values.variant}"` : "",
      ].filter(Boolean);
      const attrs = props.length ? ` ${props.join(" ")}` : "";
      return `${importCode}\n\n<Alert${attrs}>\n  <AlertIcon />\n  <div>\n    <AlertTitle>Heads up!</AlertTitle>\n    <AlertDescription>You can add components using the CLI.</AlertDescription>\n  </div>\n</Alert>`;
    }
  },
  "examples": [
    {
      "id": "visual-variants",
      "title": "Visual Themes Showcase",
      "description": "Shows how the component looks across different style presets.",
      "demo": "AlertVariantsPreview",
      "code": "import Alert, { \n  AlertIcon, \n  AlertTitle, \n  AlertDescription \n} from \"@/components/ui/alert\";\n\nexport default function AlertVariantsGroup() {\n  return (\n    <div className=\"flex flex-col gap-4 w-fit\">\n      <Alert severity=\"info\" variant=\"subtle\">\n            <AlertIcon />\n            <div className=\"flex-1 min-w-0\">\n              <AlertTitle>Storage Limit</AlertTitle>\n              <AlertDescription>\n                Your workspace is currently at 84% capacity limit.\n              </AlertDescription>\n            </div>\n          </Alert>\n    \n          <Alert severity=\"error\" variant=\"subtle\">\n            <AlertIcon />\n            <div className=\"flex-1 min-w-0\">\n              <AlertTitle>Storage Limit</AlertTitle>\n              <AlertDescription>\n                Your workspace is currently at 84% capacity limit.\n              </AlertDescription>\n            </div>\n          </Alert>\n    \n          <Alert severity=\"warning\" variant=\"subtle\">\n            <AlertIcon />\n            <div className=\"flex-1 min-w-0\">\n              <AlertTitle>Storage Limit</AlertTitle>\n              <AlertDescription>\n                Your workspace is currently at 84% capacity limit.\n              </AlertDescription>\n            </div>\n          </Alert>\n        </div>\n  );\n}"
    },
    {
      "id": "functional-features",
      "title": "Interactive Features Showcase",
      "description": "Bundled examples showing dismissal systems and structural icon overrides.",
      "demo": "AlertFeaturesPreview",
      "code": "import Alert, { \n  AlertIcon, \n  AlertTitle, \n  AlertDescription,\n  AlertAction \n} from \"@/components/ui/alert\";\nimport { Terminal, ShieldAlert } from \"lucide-react\";\n\nexport default function AlertFeaturesGroup() {\n  return (\n    <div className=\"flex flex-col gap-4\">\n      {/* 1. Dismissible Alert Action */}\n      <Alert severity=\"info\" variant=\"subtle\">\n        <AlertIcon />\n        <AlertTitle>\n          Dismissible Notification\n          <AlertDescription>Click the button on the right to remove this block.</AlertDescription>\n        </AlertTitle>\n        <AlertAction onClose={() => alert(\"Alert closed!\")} />\n      </Alert>\n\n      {/* 2. Custom Icon Replacement */}\n      <Alert severity=\"info\" variant=\"subtle\">\n        <AlertIcon icon={Terminal} />\n        <AlertTitle>\n          Developer Console Log\n          <AlertDescription>The cloud instance build process completed code processing.</AlertDescription>\n        </AlertTitle>\n      </Alert>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "severity",
      "type": "\"success\" | \"info\" | \"warning\" | \"error\"",
      "defaultValue": "\"warning\"",
      "description": "Changes both the styling theme and matching default status graphics inside the banner."
    },
    {
      "name": "variant",
      "type": "\"subtle\" | \"solid\" | \"outline\"",
      "defaultValue": "\"subtle\"",
      "description": "Changes the layout visuals between soft filled tones, bold solid colors, or empty transparent bodies outlined with borders."
    },
    {
      "name": "children",
      "type": "React.ReactNode",
      "description": "The collection of sub-elements, like icons, title texts, and description paragraphs, that go inside the container."
    },
    {
      "name": "AlertIcon.icon",
      "type": "React.ComponentType<{ className?: string }>",
      "defaultValue": "undefined",
      "description": "Accepts a React graphic component or asset to completely replace the built-in status badge graphics."
    },
    {
      "name": "AlertAction.onClose",
      "type": "() => void",
      "defaultValue": "undefined",
      "description": "Triggers a practical close button on the right edge. Fires this custom function when clicked."
    }
  ]
};
