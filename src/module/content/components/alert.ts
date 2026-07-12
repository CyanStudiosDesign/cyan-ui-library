import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function AlertDemo() {
  return (
    <Alert severity="info" variant="outline">
      <AlertIcon />
      <AlertTitle>
        Update notice
        <AlertDescription>
          A brand new version of this application is ready for download.
        </AlertDescription>
      </AlertTitle>
    </Alert>
  );
}`;

export const alertDoc: ComponentDoc = {
  slug: "alert",
  title: "Alert",
  description:
    "A callout banner designed to highlight critical updates, quick system logs, errors, or feedback messages that demand a user's notice.",

  installation: {
    command: "cyan add alert",
    manual: [
      "Install the icon library by running: npm install lucide-react",
      "Copy the Alert.tsx file directly into your local components/ui folder.",
    ],
  },

  usage: {
    importCode: `import Alert, { 
  AlertIcon, 
  AlertTitle, 
  AlertDescription, 
  AlertAction 
} from "@/components/ui/alert";`,

    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Alert",
    children: [
      { name: "AlertIcon" },
      {
        name: "AlertTitle",
        children: [{ name: "AlertDescription" }],
      },
      { name: "AlertAction" },
    ],
  },

  examples: [
    {
      id: "visual-variants",
      title: "Visual Themes Showcase",
      description:
        "Shows how the component looks across different style presets.",
      previewKey: "alert-variants",
      code: `import Alert, { 
  AlertIcon, 
  AlertTitle, 
  AlertDescription 
} from "@/components/ui/alert";

export default function AlertVariantsGroup() {
  return (
    <div className="flex flex-col gap-4 w-fit">
      <Alert severity="info" variant="subtle">
            <AlertIcon />
            <div className="flex-1 min-w-0">
              <AlertTitle>Storage Limit</AlertTitle>
              <AlertDescription>
                Your workspace is currently at 84% capacity limit.
              </AlertDescription>
            </div>
          </Alert>
    
          <Alert severity="error" variant="subtle">
            <AlertIcon />
            <div className="flex-1 min-w-0">
              <AlertTitle>Storage Limit</AlertTitle>
              <AlertDescription>
                Your workspace is currently at 84% capacity limit.
              </AlertDescription>
            </div>
          </Alert>
    
          <Alert severity="warning" variant="subtle">
            <AlertIcon />
            <div className="flex-1 min-w-0">
              <AlertTitle>Storage Limit</AlertTitle>
              <AlertDescription>
                Your workspace is currently at 84% capacity limit.
              </AlertDescription>
            </div>
          </Alert>
        </div>
  );
}`,
    },
    {
      id: "functional-features",
      title: "Interactive Features Showcase",
      description:
        "Bundled examples showing dismissal systems and structural icon overrides.",
      previewKey: "alert-features",
      code: `import Alert, { 
  AlertIcon, 
  AlertTitle, 
  AlertDescription,
  AlertAction 
} from "@/components/ui/alert";
import { Terminal, ShieldAlert } from "lucide-react";

export default function AlertFeaturesGroup() {
  return (
    <div className="flex flex-col gap-4">
      {/* 1. Dismissible Alert Action */}
      <Alert severity="info" variant="subtle">
        <AlertIcon />
        <AlertTitle>
          Dismissible Notification
          <AlertDescription>Click the button on the right to remove this block.</AlertDescription>
        </AlertTitle>
        <AlertAction onClose={() => alert("Alert closed!")} />
      </Alert>

      {/* 2. Custom Icon Replacement */}
      <Alert severity="info" variant="subtle">
        <AlertIcon icon={Terminal} />
        <AlertTitle>
          Developer Console Log
          <AlertDescription>The cloud instance build process completed code processing.</AlertDescription>
        </AlertTitle>
      </Alert>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "severity",
      type: '"success" | "info" | "warning" | "error"',
      defaultValue: '"warning"',
      description:
        "Changes both the styling theme and matching default status graphics inside the banner.",
    },
    {
      name: "variant",
      type: '"subtle" | "solid" | "outline"',
      defaultValue: '"subtle"',
      description:
        "Changes the layout visuals between soft filled tones, bold solid colors, or empty transparent bodies outlined with borders.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description:
        "The collection of sub-elements, like icons, title texts, and description paragraphs, that go inside the container.",
    },
    {
      name: "AlertIcon.icon",
      type: "React.ComponentType<{ className?: string }>",
      defaultValue: "undefined",
      description:
        "Accepts a React graphic component or asset to completely replace the built-in status badge graphics.",
    },
    {
      name: "AlertAction.onClose",
      type: "() => void",
      defaultValue: "undefined",
      description:
        "Triggers a practical close button on the right edge. Fires this custom function when clicked.",
    },
  ],
};