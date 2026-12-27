import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { DateReel } from "@/components/ui/date-reel";

export default function DateReelDemo() {
  return <DateReel />;
}`;

const dateOnlyExampleCode = `import { DateReel } from "@/components/ui/date-reel";

export default function DateOnlyReelDemo() {
  return <DateReel mode="date" />;
}`;

const monthYearExampleCode = `import { DateReel } from "@/components/ui/date-reel";

export default function MonthYearReelDemo() {
  return <DateReel mode="month-year" />;
}`;

export const dateReelMeta: ComponentMeta = {
  slug: "date-reel",
  title: "Date Reel",
  category: "inputs",
  description:
    "iOS-style 3D cylindrical date and time wheel picker with pooled rows, exponential flick glide, rubber-band bounds, and spinbutton accessibility.",
  installation: { command: "cyan ui date-reel" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { DateReel } from "@/components/ui/date-reel";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "mode",
        label: "Mode",
        defaultValue: "datetime",
        options: [
          ["datetime", "Date & Time"],
          ["date", "Date Only"],
          ["time", "Time Only"],
          ["month-year", "Month · Year"],
        ],
      },
      {
        type: "select",
        name: "dateOrder",
        label: "Date Order",
        defaultValue: "dmy",
        options: [
          ["dmy", "12 Dec 2027"],
          ["mdy", "Dec 12 2027"],
        ],
      },
      {
        type: "select",
        name: "monthFormat",
        label: "Month Format",
        defaultValue: "short",
        options: [
          ["short", "Dec"],
          ["numeric", "12"],
          ["long", "December"],
        ],
      },
      {
        type: "select",
        name: "hourFormat",
        label: "Time Format",
        defaultValue: "12",
        options: [
          ["12", "12 Hour"],
          ["24", "24 Hour"],
        ],
      },
      {
        type: "select",
        name: "variant",
        label: "Surface",
        defaultValue: "surface",
        options: [
          ["surface", "Surface"],
          ["glass", "Liquid Glass"],
        ],
      },
      {
        type: "boolean",
        name: "sound",
        label: "Tick Sound",
        defaultValue: false,
      },
    ],
    code: (values, importCode) => {
      const props = [
        values.mode && values.mode !== "datetime" ? `mode="${values.mode}"` : "",
        values.dateOrder && values.dateOrder !== "dmy" ? `dateOrder="${values.dateOrder}"` : "",
        values.monthFormat && values.monthFormat !== "short" ? `monthFormat="${values.monthFormat}"` : "",
        values.hourFormat && values.hourFormat !== "12" ? `hourFormat="${values.hourFormat}"` : "",
        values.variant && values.variant !== "surface" ? `variant="${values.variant}"` : "",
        values.sound === "true" ? "sound" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<DateReel${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
    { id: "date-only", title: "Date Only", demo: "DateOnlyPreview", code: dateOnlyExampleCode },
    { id: "month-year", title: "Month & Year", demo: "MonthYearPreview", code: monthYearExampleCode },
  ],
  props: [
    { name: "value", type: "Date", description: "Controlled selected Date." },
    { name: "defaultValue", type: "Date", description: "Initial uncontrolled Date." },
    { name: "onChange", type: "(date: Date) => void", description: "Called once the wheel rests on a new value." },
    { name: "mode", type: '"datetime" | "date" | "time" | "month-year"', defaultValue: '"datetime"', description: "Columns displayed in the picker." },
    { name: "dateOrder", type: '"dmy" | "mdy"', defaultValue: '"dmy"', description: "Orders columns as Day Month Year or Month Day Year." },
    { name: "monthFormat", type: '"short" | "numeric" | "long"', defaultValue: '"short"', description: "Renders months as Dec, 12, or December." },
    { name: "hourFormat", type: '"12" | "24"', defaultValue: '"12"', description: "Switches between 12-hour AM/PM and 24-hour time." },
    { name: "variant", type: '"surface" | "glass"', defaultValue: '"surface"', description: "Visual surface material." },
    { name: "sound", type: "boolean", defaultValue: "false", description: "Plays a rate-limited tick sound when rows cross center." },
    { name: "minYear", type: "number", defaultValue: "1970", description: "Minimum selectable year." },
    { name: "maxYear", type: "number", defaultValue: "2040", description: "Maximum selectable year." },
  ],
};
