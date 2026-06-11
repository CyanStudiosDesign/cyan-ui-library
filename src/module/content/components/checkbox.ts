import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="flex flex-col gap-1">
  <CheckboxLabel>
    <CheckboxIndicator />
    Accept terms and conditions
  </CheckboxLabel>
  <CheckboxDescription>
    By checking this box, you agree to our centralized terms of service and privacy rules.
  </CheckboxDescription>
</div>`;

const disabledExampleCode = `<CheckboxLabel>
  <CheckboxIndicator disabled />
  <span className="opacity-50">Subscribe to weekly newsletter</span>
</CheckboxLabel>`;

const cardWrapperExampleCode = `<CheckboxCard>
  <CheckboxLabel>
    <CheckboxIndicator />
    Enable notifications
  </CheckboxLabel>
  <CheckboxDescription>
    Automatically sync and push immediate system updates directly onto your user desktop dashboard environment.
  </CheckboxDescription>
</CheckboxCard>`;

export const checkboxDoc: ComponentDoc = {
  slug: "checkbox",
  title: "Checkbox",
  description:
    "A modular, compound checkbox architecture that operates standalone or injects localized active states across surrounding parent card block elements using React Context.",

  installation: {
    command: "cyan add checkbox",
    manual: [
      "Copy the checkbox files into your components/ui/checkbox directory.",
      "Verify that your global CSS configurations expose the required color tokens (e.g., bg-surface, text-fg-inverse).",
    ],
  },

  usage: {
    importCode: `import { 
  CheckboxCard, 
  CheckboxIndicator, 
  CheckboxLabel, 
  CheckboxDescription 
} from "@/components/ui/checkbox";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "basic-description",
      title: "Standard With Description",
      description: "A foundational layout grouping the checkbox indicator, primary label element, and a aligned structural helper text line underneath.",
      previewKey: "checkbox-basic",
      code: defaultExampleCode,
    },
    {
      id: "disabled-state",
      title: "Disabled State",
      description: "Hhalts user pointer interaction listeners and fades the visual canvas to accurately mark an inactive interface point.",
      previewKey: "checkbox-disabled",
      code: disabledExampleCode,
    },
    {
      id: "card-integration",
      title: "Context-Driven Card Wrapper",
      description: "Demonstrates the state-sharing pattern. Enclosing children inside a CheckboxCard allows the checkbox interaction to alter the structural card background dynamically.",
      previewKey: "checkbox-card",
      code: cardWrapperExampleCode,
    },
  ],

  props: [
    {
      name: "CheckboxIndicator.disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Strips pointer events, applies styling overrides, and locks interaction switches completely.",
    },
    {
      name: "CheckboxCard.children",
      type: "React.ReactNode",
      description: "Accepts compound structural child elements and initializes the unified context state provider layer.",
    },
    {
      name: "CheckboxLabel.children",
      type: "React.ReactNode",
      description: "Wraps target user selection copy alongside the CheckboxIndicator in a baseline flex alignment row.",
    },
    {
      name: "CheckboxDescription.children",
      type: "React.ReactNode",
      description: "Supplies secondary explanatory messaging strings positioned with left gutter alignment padding.",
    },
  ],
};