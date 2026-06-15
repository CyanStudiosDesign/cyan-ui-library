import type { ComponentDoc } from "@/module/types/component-doc";

export const alertDoc: ComponentDoc = {
  slug: "alert",
  title: "Alert",
  description: "Displays an important message that requires user attention.",

  installation: {
    command: "cyan add alert",
    manual: ["Install lucide-react.", "Copy Alert.tsx into your UI folder."],
  },

  usage: {
    importCode: `import Alert from "@/components/ui/alert/Alert";`,
    exampleCode: `<Alert
  severity="info"
  variant="outline"
  title="New feature available"
  description="Dark mode is now available in your account settings."
/>`,
  },

  examples: [
    {
      id: "default",
      title: "Default",
      description: "A standard success alert.",
      previewKey: "alert-default",
      code: `<Alert
  severity="success"
  variant="subtle"
  title="Payment successful"
  description="Your payment has been processed."
  onClose={() => console.log("Alert dismissed")}
/>`,
    },
  ],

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

  props: [
    {
      name: "severity",
      type: '"success" | "info" | "warning" | "error"',
      defaultValue: '"warning"',
      description: "Controls the semantic state of the alert.",
    },
    {
      name: "variant",
      type: '"subtle" | "solid" | "outline"',
      defaultValue: '"subtle"',
      description: "Controls the visual appearance.",
    },
    {
      name: "title",
      type: "string",
      description: "The primary message displayed by the alert.",
    },
    {
      name: "description",
      type: "string",
      description: "Supporting information displayed below the title.",
    },
    {
      name: "onClose",
      type: "() => void",
      description:
        "Displays the close button and runs when the user dismisses the alert.",
    },
  ],
};
