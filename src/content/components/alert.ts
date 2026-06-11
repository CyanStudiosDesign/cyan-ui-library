import type { ComponentDoc } from "@/types/component-doc";

export const alertDoc: ComponentDoc = {
  slug: "alert",
  title: "Alert",
  description: "Displays an important message that requires user attention.",

  installation: {
    command: "npx zenvital-ui add alert",
    manual: ["Install lucide-react.", "Copy Alert.tsx into your UI folder."],
  },

  usage: {
    importCode: `import Alert from "@/components/ui/alert/Alert";`,
    exampleCode: `<Alert
  severity="success"
  variant="subtle"
  title="Payment successful"
  description="Your payment has been processed."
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
/>`,
    },
  ],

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
  ],
};