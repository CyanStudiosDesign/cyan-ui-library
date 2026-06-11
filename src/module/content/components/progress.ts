import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Progress value={50} />`;

const dynamicAnimateExampleCode = `const AnimatedProgressExample = () => {
  const [progress, setProgress] = React.useState(15);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 15 : prev + 25));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-sm p-5 bg-surface border border-border rounded-xl shadow-sm space-y-3 mx-auto">
      <div className="flex justify-between text-xs font-mono text-fg-muted">
        <span>Task Synchronization</span>
        <span className="font-bold text-fg">{progress}%</span>
      </div>
      <Progress value={progress} className="w-full h-2" />
    </div>
  );
};`;

export const progressDoc: ComponentDoc = {
  slug: "progress",
  title: "Progress Bar",
  description:
    "A hardware-accelerated visual completion tracking bar utilizing isolated matrix translations for fluid, high-performance scale animations.",

  installation: {
    command: "cyan add progress",
    manual: [
      "Copy the progress and demo component files into your components/ui directory.",
      "Verify your canvas background and text inversion tokens align perfectly with your root design layout variables.",
    ],
  },

  usage: {
    importCode: `import { Progress } from "@/components/ui/progress";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "static-bar",
      title: "Static Configuration",
      description: "A simple horizontal progress track displaying an explicit completion percentage node value out of the box.",
      previewKey: "progress-basic",
      code: defaultExampleCode,
    },
    {
      id: "animated-intervals",
      title: "Live Interval Simulation",
      description: "Demonstrates high-performance scaling. Hooks an internal simulation state into stepping intervals to showcase fluid hardware-accelerated slider loops.",
      previewKey: "progress-animated",
      code: dynamicAnimateExampleCode,
    },
  ],

  props: [
    {
      name: "value",
      type: "number",
      description: "The current progression completion scale parameter evaluated strictly within a numerical boundary matrix of 0 to 100.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Custom CSS layout and scaling utility utility strings merged onto the background bar frame track via the cn() helper.",
    },
  ],
};