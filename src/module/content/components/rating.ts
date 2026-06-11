import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `const InteractiveRatingExample = () => {
  const [rating, setRating] = React.useState(3);
  return (
    <div className="flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm max-w-xs mx-auto">
      <Rating.Full value={rating} onChange={setRating} />
      <span className="text-xs font-mono text-fg-subtle">{rating} out of 5 stars</span>
    </div>
  );
};`;

const staticHalfExampleCode = `<div className="flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm max-w-xs mx-auto">
  <Rating.Half value={4.5} />
  <span className="text-xs font-mono text-fg-subtle">4.5 out of 5 stars (Read-Only)</span>
</div>`;

export const ratingDoc: ComponentDoc = {
  slug: "rating",
  title: "Rating",
  description:
    "A modular, compound rating system combining full-step interactive selection nodes with fractional, sub-pixel static display layers.",

  installation: {
    command: "cyan add rating",
    manual: [
      "Copy the rating primitives folder structure into your components/ui directory.",
      "Verify your Tailwind layers map standard palette utilities (e.g., text-yellow-400, text-gray-300).",
    ],
  },

  usage: {
    importCode: `import { Rating } from "@/components/ui/rating";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "interactive-full",
      title: "Interactive Full Stars",
      description: "An operational selection component supporting immediate click state dispatchers, interactive scales, and quick micro-hover transitions.",
      previewKey: "rating-interactive",
      code: defaultExampleCode,
    },
    {
      id: "static-half",
      title: "Static Fractional Readout",
      description: "A read-only presentation layer utilizing absolute width clipping metrics to visualize half-star (0.5 precision) scores accurately.",
      previewKey: "rating-static",
      code: staticHalfExampleCode,
    },
  ],

  props: [
    {
      name: "Rating.Full.value",
      type: "number",
      description: "The live controlled index integer used to determine the count of active, filled svg nodes.",
    },
    {
      name: "Rating.Full.onChange",
      type: "(value: number) => void",
      description: "Callback function fired immediately when an inline star button path receives a clean click interaction.",
    },
    {
      name: "Rating.Half.value",
      type: "number",
      description: "The absolute read-only scalar float used to calculate inner fractional overlay clip metrics.",
    },
    {
      name: "totalStars",
      type: "number",
      defaultValue: "5",
      description: "Governs the size parameters of the instantiated array mapping layout row.",
    },
  ],
};