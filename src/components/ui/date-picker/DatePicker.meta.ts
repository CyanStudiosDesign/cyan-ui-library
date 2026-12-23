import type { ComponentMeta } from "@/registry/types";

export const datePickerMeta: ComponentMeta = {
  "slug": "date-picker",
  "title": "Date Picker",
  "category": "inputs",
  "description": "A shadcn-inspired date picker that wraps the Cyan UI Calendar with a token-styled trigger, popover, clear action, and controlled state support.",
  "installation": {
    "command": "cyan add date-picker",
    "manual": [
      "Copy the date-picker folder into your local components/ui directory.",
      "Ensure the Calendar component is available because DatePicker reuses it for date selection.",
      "Verify global focus-ring-visible, bg-canvas, bg-surface, text-fg, and border-border tokens are present."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { DatePicker } from \"@/components/ui/date-picker\";",
    "exampleCode": "import { DatePicker } from \"@/components/ui/date-picker\";\n\nexport default function DatePickerDemo() {\n  return <DatePicker placeholder=\"Select a date\" />;\n}"
  },
  "composition": {
    "name": "DatePicker",
    "children": [
      {
        "name": "Trigger button"
      },
      {
        "name": "Popover dialog",
        "children": [
          {
            "name": "Calendar"
          }
        ]
      },
      {
        "name": "Clear button"
      }
    ]
  },
  "examples": [
    {
      "id": "default",
      "title": "Default Date Picker",
      "description": "A compact trigger that opens the Calendar in a popover and formats the selected date.",
      "demo": "DatePickerDefaultPreview",
      "code": "import { DatePicker } from \"@/components/ui/date-picker\";\n\nexport default function DatePickerDemo() {\n  return <DatePicker placeholder=\"Select a date\" />;\n}"
    },
    {
      "id": "controlled",
      "title": "Controlled Date Picker",
      "description": "Use value and onChange to keep the selected date in application state.",
      "demo": "DatePickerControlledPreview",
      "code": "\"use client\";\n\nimport { useState } from \"react\";\nimport { DatePicker } from \"@/components/ui/date-picker\";\n\nexport default function ControlledDatePickerDemo() {\n  const [date, setDate] = useState<Date | undefined>(new Date());\n\n  return <DatePicker value={date} onChange={setDate} align=\"center\" />;\n}"
    },
    {
      "id": "constraints",
      "title": "Date Constraints",
      "description": "Pass minDate and maxDate to restrict selection to a valid booking window.",
      "demo": "DatePickerConstraintsPreview",
      "code": "import { DatePicker } from \"@/components/ui/date-picker\";\n\nexport default function ConstrainedDatePickerDemo() {\n  const today = new Date();\n  const nextMonth = new Date(\n    today.getFullYear(),\n    today.getMonth() + 1,\n    today.getDate()\n  );\n\n  return (\n    <DatePicker\n      placeholder=\"Book a slot\"\n      minDate={today}\n      maxDate={nextMonth}\n      weekStartsOn={1}\n    />\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "value",
      "type": "Date",
      "defaultValue": "undefined",
      "description": "Controlled selected date value."
    },
    {
      "name": "defaultValue",
      "type": "Date",
      "defaultValue": "undefined",
      "description": "Initial selected date for uncontrolled usage."
    },
    {
      "name": "onChange",
      "type": "(date: Date | undefined) => void",
      "defaultValue": "undefined",
      "description": "Called when a date is selected or cleared."
    },
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "\"Pick a date\"",
      "description": "Trigger text displayed before a date is selected."
    },
    {
      "name": "minDate",
      "type": "Date",
      "defaultValue": "undefined",
      "description": "Disables dates before this value."
    },
    {
      "name": "maxDate",
      "type": "Date",
      "defaultValue": "undefined",
      "description": "Disables dates after this value."
    },
    {
      "name": "weekStartsOn",
      "type": "0 | 1",
      "defaultValue": "0",
      "description": "Controls whether weeks begin on Sunday or Monday."
    },
    {
      "name": "align",
      "type": "\"start\" | \"center\" | \"end\"",
      "defaultValue": "\"start\"",
      "description": "Controls popover alignment relative to the trigger."
    },
    {
      "name": "closeOnSelect",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Closes the popover immediately after selecting a date when enabled."
    },
    {
      "name": "clearable",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Shows a clear button when a date is selected."
    }
  ]
};
