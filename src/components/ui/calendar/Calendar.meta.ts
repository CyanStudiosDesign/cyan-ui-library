import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { Calendar } from "@/components/ui/calendar";

export default function CalendarDemo() {
  return <Calendar mode="range" />;
}`;

const singleExampleCode = `import { Calendar } from "@/components/ui/calendar";

export default function CalendarSingleDemo() {
  return <Calendar mode="single" defaultValue={new Date()} />;
}`;

const dualMonthExampleCode = `import { Calendar } from "@/components/ui/calendar";

export default function CalendarDualMonthDemo() {
  return <Calendar mode="range" numberOfMonths={2} />;
}`;

export const calendarMeta: ComponentMeta = {
  slug: "calendar",
  title: "Calendar",
  category: "inputs",
  gridSpan: "2x1",
  description:
    "Airbnb-inspired calendar with single or continuous range pill selection, hover range preview, dual-month view, and tactile feedback.",
  installation: {
    command: "cyan ui calendar",
    manual: [
      "Install lucide-react: npm install lucide-react",
      "Copy Calendar.tsx into your components/ui/calendar directory.",
    ],
  },
  dependencies: {
    packages: ["clsx", "lucide-react", "tailwind-merge"],
  },
  usage: {
    importCode: `import { Calendar } from "@/components/ui/calendar";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "mode",
        label: "Selection Mode",
        defaultValue: "range",
        options: [
          ["range", "Range"],
          ["single", "Single Date"],
        ],
      },
      {
        type: "select",
        name: "numberOfMonths",
        label: "Months",
        defaultValue: "1",
        options: [
          ["1", "1 Month"],
          ["2", "2 Months"],
        ],
      },
      {
        type: "select",
        name: "weekStartsOn",
        label: "Week Starts",
        defaultValue: "0",
        options: [
          ["0", "Sunday"],
          ["1", "Monday"],
        ],
      },
      {
        type: "boolean",
        name: "showOutsideDays",
        label: "Outside Days",
        defaultValue: true,
      },
    ],
    code: (values, importCode) => {
      const props = [
        `mode="${values.mode || "range"}"`,
        values.numberOfMonths === "2" ? "numberOfMonths={2}" : "",
        values.weekStartsOn === "1" ? "weekStartsOn={1}" : "",
        values.showOutsideDays === "false" ? "showOutsideDays={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Calendar ${props} />`;
    },
  },
  examples: [
    {
      id: "calendar-default",
      title: "Range Selection",
      description: "Airbnb-style continuous pill range selection with live night counter.",
      demo: "CalendarDefaultPreview",
      code: defaultExampleCode,
    },
    {
      id: "calendar-custom-config",
      title: "Single Date",
      description: "Single date selection starting weeks on Monday.",
      demo: "CalendarCustomConfigPreview",
      code: singleExampleCode,
    },
    {
      id: "calendar-multiple",
      title: "Dual Month",
      description: "Side-by-side two-month layout for extended date range picking.",
      demo: "CalendarMultipleMonthsPreview",
      code: dualMonthExampleCode,
    },
  ],
  props: [
    {
      name: "mode",
      type: '"single" | "multiple" | "range"',
      defaultValue: '"single"',
      description: "Selects a single date, multiple dates, or a continuous date range.",
    },
    {
      name: "numberOfMonths",
      type: "1 | 2",
      defaultValue: "1",
      description: "Renders 1 or 2 side-by-side month grids.",
    },
    {
      name: "showFooter",
      type: "boolean",
      defaultValue: "true in range mode",
      description: "Displays the selected date/range summary and Clear button.",
    },
    {
      name: "weekStartsOn",
      type: "0 | 1",
      defaultValue: "0",
      description: "Starts the week on Sunday (0) or Monday (1).",
    },
    {
      name: "showOutsideDays",
      type: "boolean",
      defaultValue: "false",
      description: "Shows leading/trailing days from adjacent months.",
    },
    {
      name: "minDate",
      type: "Date",
      defaultValue: "undefined",
      description: "Disables dates earlier than minDate.",
    },
    {
      name: "maxDate",
      type: "Date",
      defaultValue: "undefined",
      description: "Disables dates later than maxDate.",
    },
  ],
};
