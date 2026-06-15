import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Card size="md" variant="default">
  <CardMedia 
    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60" 
    alt="Developer Workspace" 
  />
  <CardHeader>
    <CardTitle>Web Development 101</CardTitle>
    <CardDescription>Master the fundamentals of modern frontend engineering architectures.</CardDescription>
  </CardHeader>
  <CardContent>
    Learn HTML, CSS, JavaScript, and responsive design patterns through practical step-by-step code modules.
  </CardContent>
  <CardFooter>
    <CardAction>Get Started</CardAction>
  </CardFooter>
</Card>`;

const glassExampleCode = `<Card size="md" variant="glass" hoverEffect="glow">
  <CardHeader>
    <CardTitle>Glassmorphism Effect</CardTitle>
    <CardDescription>A beautiful backdrop-blur style for premium overlay blocks.</CardDescription>
  </CardHeader>
  <CardContent>
    Blends natively with colorful background environments using opacity-70 layers and subtle focus highlights.
  </CardContent>
</Card>`;

const horizontalExampleCode = `<Card size="lg" layout="horizontal" variant="bordered">
  <CardMedia 
    src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop&q=60" 
    alt="Code on Monitor"
    aspectRatio="square" 
  />
  <div className="flex flex-col flex-1">
    <CardHeader>
      <CardTitle>System Architecture</CardTitle>
      <CardDescription>Horizontal list-item card representation.</CardDescription>
    </CardHeader>
    <CardContent>
      Optimized layout structures built specifically for search lists, dashboards, and feed rows.
    </CardContent>
  </div>
</Card>`;

const pressableExampleCode = `<Card size="sm" isPressable hoverEffect="lift">
  <CardHeader>
    <CardTitle>Interactive Frame</CardTitle>
    <CardDescription>Click or tap to interact.</CardDescription>
  </CardHeader>
  <CardContent className="text-xs">
    Features an active scaling transformation along with a high-emphasis hovering lift animation.
  </CardContent>
</Card>`;

export const cardDoc: ComponentDoc = {
  slug: "card",
  title: "Card",
  description:
    "A highly composable content container built with a compound component pattern to display structured imagery, typography, and actions.",

  installation: {
    command: "cyan add card",
    manual: [
      "Copy the card component file into your components/ui directory.",
      "Ensure you have configured your core background, surface, and border design tokens in your global CSS.",
    ],
  },

  usage: {
    importCode: `import {
  Card,
  CardMedia,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
  name: "Card",
  children: [
    { name: "CardMedia" },
    {
      name: "CardHeader",
      children: [
        { name: "CardTitle" },
        { name: "CardDescription" },
      ],
    },
    { name: "CardContent" },
    {
      name: "CardFooter",
      children: [{ name: "CardAction" }],
    },
  ],
},

  examples: [
    {
      id: "default",
      title: "Default Card",
      description: "A standard vertical card block layout equipped with a media anchor, metadata, body text, and explicit call-to-actions.",
      previewKey: "card-default",
      code: defaultExampleCode,
    },
    {
      id: "horizontal",
      title: "Horizontal Layout",
      description: "Side-by-side row composition featuring square media scaling, highly effective for list feeds or product items.",
      previewKey: "card-horizontal",
      code: horizontalExampleCode,
    },
    {
      id: "glass",
      title: "Glassmorphism & Glow",
      description: "A modern visual aesthetic that introduces transparency layers, background blur filtering, and a soft outer border glow on hover.",
      previewKey: "card-glass",
      code: glassExampleCode,
    },
    {
      id: "pressable",
      title: "Pressable & Lift",
      description: "Configures the container to behave like an interactive button, complete with touch active scaling feedback and elevation lifts.",
      previewKey: "card-pressable",
      code: pressableExampleCode,
    },
  ],

  props: [
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "xl"',
      defaultValue: '"md"',
      description: "Controls the max-width bounding constraints, padding balances, and contextual child text sizes via React Context.",
    },
    {
      name: "variant",
      type: '"default" | "bordered" | "ghost" | "glass"',
      defaultValue: '"default"',
      description: "Determines background surface token mappings, shadow values, and structural borders.",
    },
    {
      name: "layout",
      type: '"vertical" | "horizontal"',
      defaultValue: '"vertical"',
      description: "Flips the structural flex direction axis to arrange elements as either a column stack or a continuous row format.",
    },
    {
      name: "hoverEffect",
      type: '"none" | "lift" | "zoom" | "glow"',
      defaultValue: '"none"',
      description: "Specifies the active micro-interaction animation applied when pointer hovering states are triggered.",
    },
    {
      name: "isPressable",
      type: "boolean",
      defaultValue: "false",
      description: "Transforms the element visually into an accessible click target with appropriate cursors and compression transitions.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "When active, completely halts pointer interactions, turns off all micro-animations, and applies a transparent gray filter matrix overlay.",
    },
    {
      name: "CardMedia.aspectRatio",
      type: '"video" | "square" | "auto"',
      defaultValue: '"video"',
      description: "Sets the fixed layout scaling box metric proportions for underlying image or media sources.",
    },
  ],
};