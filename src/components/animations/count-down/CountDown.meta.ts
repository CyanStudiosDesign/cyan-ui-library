import type { ComponentMeta } from "@/registry/types";

const importCode = `import { CountDown } from "@/components/animations/count-down";`;
const exampleCode = `<CountDown seconds={3665} showDays={false} />`;

export const countDownMeta: ComponentMeta = {
  slug: "count-down",
  title: "Count Down",
  category: "animate",
  gridSpan: "1x2",
  isNew: true,
  description:
    "A rolling-digit countdown timer with tabular numerals, optional days segment, and theme-token styling.",
  installation: { command: "cyan ui count-down" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "range",
        name: "seconds",
        label: "Seconds",
        defaultValue: 3665,
        min: 60,
        max: 90000,
        step: 60,
      },
      {
        type: "boolean",
        name: "showDays",
        label: "Show Days",
        defaultValue: false,
      },
      {
        type: "boolean",
        name: "autoStart",
        label: "Auto Start",
        defaultValue: true,
      },
    ],
    code: (values, imports) => {
      const seconds = Number(values.seconds ?? 3665);
      const showDays = values.showDays === "true";
      const autoStart = values.autoStart !== "false";
      return `${imports}

<CountDown seconds={${seconds}} showDays={${showDays}} autoStart={${autoStart}} />`;
    },
  },
  examples: [{ id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode }],
  props: [
    {
      name: "seconds",
      type: "number",
      defaultValue: "3665",
      description: "Starting duration in seconds when targetDate is omitted.",
    },
    {
      name: "targetDate",
      type: "string | Date",
      defaultValue: "-",
      description: "Target timestamp to count down toward.",
    },
    {
      name: "showDays",
      type: "boolean",
      defaultValue: "false",
      description: "Always display the days segment.",
    },
    {
      name: "autoStart",
      type: "boolean",
      defaultValue: "true",
      description: "Start ticking automatically on mount.",
    },
  ],
};
