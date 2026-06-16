import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function CalendarDemo() {
  return (
    <Calendar mode="single" />
  );
}`;

export const calendarDoc: ComponentDoc = {
  slug: "calendar",
  title: "Calendar",
  description:
    "An interactive date picker that lets users navigate months, jump to specific years, and click to select a single date, multiple dates, or a continuous date range.",

  installation: {
    command: "cyan add calendar",
    manual: [
      "Install the icon library package by running: npm install lucide-react",
      "Copy the calendar component files directly into your local components/ui directory.",
    ],
  },

  usage: {
    importCode: `import { Calendar } from "@/components/ui/calendar";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "calendar-default",
      title: "Default Calendar Layout",
      description: "Standard base rendering configured for singular day tracking.",
      previewKey: "calendar-default",
      code: `import { Calendar } from "@/components/ui/calendar";

export default function CalendarDefaultDemo() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="single"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
      />
    </div>
  );
}`,
    },
    {
      id: "calendar-custom-config",
      title: "Custom Week Transitions",
      description: "Calendar setup that starts the week structure on Mondays and hides external month trailing dates.",
      previewKey: "calendar-custom-config",
      code: `import { Calendar } from "@/components/ui/calendar";

export default function CalendarCustomConfigDemo() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="single"
        weekStartsOn={1}
        className="w-xs shadow-xl border border-border/80 bg-surface rounded-3xl"
        showOutsideDays={false}
        defaultValue={new Date()}
      />
    </div>
  );
}`,
    },
    {
      id: "calendar-min-max",
      title: "Date Selection Constraints",
      description: "Restricts active interactions to a rolling timeline frame starting from today through the upcoming two months.",
      previewKey: "calendar-min-max",
      code: `import { Calendar } from "@/components/ui/calendar";

export default function CalendarMinMaxDemo() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="single"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
        minDate={new Date()}
        maxDate={new Date(new Date().setMonth(new Date().getMonth() + 2))}
        defaultValue={new Date()}
      />
    </div>
  );
}`,
    },
    {
      id: "calendar-range",
      title: "Range Selection Format",
      description: "Enables continuous track highlights spanning custom starting and endpoint bounding ranges.",
      previewKey: "calendar-range",
      code: `import { Calendar } from "@/components/ui/calendar";

export default function CalendarRangeDemo() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="range"
        weekStartsOn={1}
        className="w-2xs shadow-xl border border-border/80 bg-surface rounded-3xl"
      />
    </div>
  );
}`,
    },
    {
      id: "calendar-multiple",
      title: "Multiple Month Grids",
      description: "Expands the layout canvas horizontally to allow panoramic view selections over broad timelines.",
      previewKey: "calendar-multiple",
      code: `import { Calendar } from "@/components/ui/calendar";

export default function CalendarMultipleMonthsDemo() {
  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="multiple"
        weekStartsOn={1}
        className="w-auto shadow-xl border border-border/80 bg-surface rounded-3xl p-4 flex gap-4"
      />
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "mode",
      type: '"single" | "multiple" | "range"',
      defaultValue: '"single"',
      description:
        "Controls how dates are highlighted and collected. Switch between a single item selection, scattered list updates, or continuous bounding pools.",
    },
    {
      name: "value",
      type: "Date | Date[] | { from: Date; to?: Date; }",
      defaultValue: "undefined",
      description:
        "The current controlled date data snapshot passed into the engine. Its data shape must align with your chosen operation mode.",
    },
    {
      name: "onChange",
      type: "(value: any) => void",
      defaultValue: "undefined",
      description:
        "A callback function triggered whenever a user highlights a square day node, returning the fresh selection values.",
    },
    {
      name: "defaultValue",
      type: "Date | Date[] | { from: Date; to?: Date; }",
      defaultValue: "undefined",
      description:
        "Sets the initial state on first page render when operating in uncontrolled mode.",
    },
    {
      name: "minDate",
      type: "Date",
      defaultValue: "undefined",
      description:
        "Locks down past selections. Any calendar dates earlier than this point turn gray and reject click entries.",
    },
    {
      name: "maxDate",
      type: "Date",
      defaultValue: "undefined",
      description:
        "Locks down future selections. Any grid elements beyond this marker are labeled invalid and deactivated.",
    },
    {
      name: "showOutsideDays",
      type: "boolean",
      defaultValue: "false",
      description:
        "When turned on, displays the trailing and leading edge tail days belonging to adjacent months in the current grid view.",
    },
    {
      name: "weekStartsOn",
      type: "0 | 1",
      defaultValue: "0",
      description:
        "Configures the index layout order of the weekday column row. Pass 0 to begin columns on Sunday, or 1 to begin on Monday.",
    },
    {
      name: "classNames",
      type: "object",
      defaultValue: "undefined",
      description:
        "A comprehensive collection of styling slots (like months, day_selected, day_today, day_disabled) to inject custom CSS styles directly into targeted sub-nodes.",
    },
  ],
};