import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Calendar 
  mode="single" 
  defaultValue={new Date()} 
/>`;

const rangeExampleCode = `<Calendar 
  mode="range" 
  defaultValue={{ 
    from: new Date(), 
    to: new Date(new Date().setDate(new Date().getDate() + 5)) 
  }} 
/>`;

const constrainedExampleCode = `<Calendar 
  mode="single"
  minDate={new Date()}
  maxDate={new Date(new Date().setMonth(new Date().getMonth() + 2))}
  defaultValue={new Date()}
/>`;

const internationalExampleCode = `<Calendar 
  mode="single"
  weekStartsOn={1}
  showOutsideDays={false}
  defaultValue={new Date()}
/>`;

export const calendarDoc: ComponentDoc = {
  slug: "calendar",
  title: "Calendar",
  description:
    "A fully featured date selection component supporting single, multiple, and range configurations alongside interactive drop-down navigation overrides.",

  installation: {
    command: "cyan add calendar",
    manual: [
      "Copy the calendar component file into your components/ui directory.",
      "Ensure the core lucide-react icon pack and your compound DropdownMenu systems are available and exported correctly.",
    ],
  },

  usage: {
    importCode: `import { Calendar } from "@/components/ui/calendar";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "single-selection",
      title: "Single Date Selection",
      description: "The classic calendar matrix layout allowing users to pick an isolated, singular calendar date target.",
      previewKey: "calendar-single",
      code: defaultExampleCode,
    },
    {
      id: "range-selection",
      title: "Date Range Selection",
      description: "Configures consecutive boundary selection highlights between a start and target end date, ideal for travel or schedule workflows.",
      previewKey: "calendar-range",
      code: rangeExampleCode,
    },
    {
      id: "constrained-bounds",
      title: "Min & Max Constraints",
      description: "Locks operational interaction boundaries using minDate and maxDate paths, styling past or future ranges with linear strikethroughs.",
      previewKey: "calendar-constrained",
      code: constrainedExampleCode,
    },
    {
      id: "international-week",
      title: "Monday-First Layout",
      description: "Modifies cell layout flow to arrange columns starting from Monday (weekStartsOn: 1) while turning off outside trailing month cells.",
      previewKey: "calendar-international",
      code: internationalExampleCode,
    },
  ],

  props: [
    {
      name: "mode",
      type: '"single" | "multiple" | "range"',
      defaultValue: '"single"',
      description: "Determines the internal tracking state schema and layout style response when selecting days.",
    },
    {
      name: "value",
      type: "Date | Date[] | { from: Date; to?: Date }",
      description: "Controlled value binder mapped to match the active operational selection mode structure.",
    },
    {
      name: "onChange",
      type: "(value: any) => void",
      description: "State event function callback triggered whenever a valid, unconstrained calendar day node cell is clicked.",
    },
    {
      name: "defaultValue",
      type: "Date | Date[] | { from: Date; to?: Date }",
      description: "Sets the initial viewport tracking coordinate frame and highlighted focus targets on absolute mounting initialization.",
    },
    {
      name: "minDate",
      type: "Date",
      description: "Sets a strict chronological floor timeline boundary behind which cells turn inactive and clear event capturing layers.",
    },
    {
      name: "maxDate",
      type: "Date",
      description: "Sets a strict chronological ceiling timeline limit above which cells become unselectable.",
    },
    {
      name: "showOutsideDays",
      type: "boolean",
      defaultValue: "true",
      description: "When set to true, displays trailing and leading overflow date blocks corresponding to neighboring months inside the active 42-day grid block.",
    },
    {
      name: "weekStartsOn",
      type: "0 | 1",
      defaultValue: "0",
      description: "Altered offset control index where passing 0 maps the grid's leading day slot to Sunday, and 1 transitions it cleanly to Monday.",
    },
    {
      name: "classNames",
      type: "object",
      description: "A comprehensive slot lookup descriptor dictionary used to supply custom styles directly into core internal engine blocks (e.g., months, weekdays, day_selected).",
    },
  ],
};