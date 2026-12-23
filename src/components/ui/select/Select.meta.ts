import type { ComponentMeta } from "@/registry/types";

export const selectMeta: ComponentMeta = {
  "slug": "select",
  "title": "Select",
  "category": "inputs",
  "description": "A clean selection box dropdown menu built with modular components. It automatically routes choices back to the parent container when an options row is clicked.",
  "installation": {
    "command": "cyan add select",
    "manual": [
      "Copy the select root, select-group, and select-item files directly into your local components/ui directory.",
      "Verify lucide-react is installed in your setup to support your chevron dropdown arrow animations."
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
    "importCode": "import { Select, SelectGroup, SelectItem } from \"@/components/ui/select\";",
    "exampleCode": "import { Select, SelectGroup, SelectItem } from \"@/components/ui/select\";\n\nexport default function SelectDemo() {\n  return (\n    <Select title=\"Select your favorite snack\">\n      <SelectGroup title=\"Fruits\">\n        <SelectItem>Apple</SelectItem>\n        <SelectItem>Mango</SelectItem>\n        <SelectItem>Banana</SelectItem>\n      </SelectGroup>\n      <SelectGroup title=\"Veggies\" showDivider={false}>\n        <SelectItem>Carrot</SelectItem>\n        <SelectItem>Broccoli</SelectItem>\n      </SelectGroup>\n    </Select>\n  );\n}"
  },
  "composition": {
    "name": "Select",
    "children": [
      {
        "name": "SelectGroup",
        "children": [
          {
            "name": "SelectItem"
          },
          {
            "name": "SelectItem"
          }
        ]
      },
      {
        "name": "SelectItem"
      }
    ]
  },
  "examples": [
    {
      "id": "select-default",
      "title": "Default Snacks Picker",
      "description": "Standard dropdown selection layout featuring section grouping thresholds for food categories.",
      "demo": "SelectDefaultPreview",
      "code": "import { Select, SelectGroup, SelectItem } from \"@/components/ui/select\";\n\nexport default function SelectDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <Select title=\"Select your favorite snack\">\n        <SelectGroup title=\"Fruits\" showDivider={true}>\n          <SelectItem>Apple</SelectItem>\n          <SelectItem>Mango</SelectItem>\n          <SelectItem>Banana</SelectItem>\n        </SelectGroup>\n\n        <SelectGroup title=\"Veggies\" showDivider={false}>\n          <SelectItem>Carrot</SelectItem>\n          <SelectItem>Broccoli</SelectItem>\n        </SelectGroup>\n      </Select>\n    </div>\n  );\n}"
    },
    {
      "id": "select-countries",
      "title": "Geographical Regional Picker",
      "description": "An organizational layout isolating countries into distinct continental sub-groups using explicit horizontal boundary lines.",
      "demo": "SelectCountriesPreview",
      "code": "import { Select, SelectGroup, SelectItem } from \"@/components/ui/select\";\n\nexport default function SelectCountriesDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <Select title=\"Select a country\">\n        <SelectGroup title=\"Asia\" showDivider={true}>\n          <SelectItem>India</SelectItem>\n          <SelectItem>Japan</SelectItem>\n          <SelectItem>Singapore</SelectItem>\n        </SelectGroup>\n\n        <SelectGroup title=\"Europe\" showDivider={false}>\n          <SelectItem>Germany</SelectItem>\n          <SelectItem>France</SelectItem>\n          <SelectItem>Italy</SelectItem>\n        </SelectGroup>\n      </Select>\n    </div>\n  );\n}"
    },
    {
      "id": "select-frameworks",
      "title": "Engineering Stack Selector",
      "description": "A developer-focused menu sorting architecture pipelines into frontend frameworks and backend runtimes.",
      "demo": "SelectFrameworksPreview",
      "code": "import { Select, SelectGroup, SelectItem } from \"@/components/ui/select\";\n\nexport default function SelectFrameworksDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <Select title=\"Choose a framework\">\n        <SelectGroup title=\"Frontend\" showDivider={true}>\n          <SelectItem>React</SelectItem>\n          <SelectItem>Vue</SelectItem>\n          <SelectItem>Angular</SelectItem>\n        </SelectGroup>\n\n        <SelectGroup title=\"Backend\" showDivider={false}>\n          <SelectItem>Spring Boot</SelectItem>\n          <SelectItem>Express</SelectItem>\n          <SelectItem>Laravel</SelectItem>\n        </SelectGroup>\n      </Select>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "The initial placeholder string written inside the box trigger button before any choice has been highlighted."
    },
    {
      "name": "value",
      "type": "string",
      "description": "Controls the selected option."
    },
    {
      "name": "onValueChange",
      "type": "(value: string) => void",
      "description": "Receives the new option value."
    },
    {
      "name": "pressAnimation",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Squishes the trigger on press and lets it rebound on release. Pass false to turn it off."
    },
    {
      "name": "id",
      "type": "string",
      "description": "ID of the trigger, for associating an external label."
    },
    {
      "name": "SelectItem.value",
      "type": "string",
      "defaultValue": "Item text",
      "description": "The value returned when the item is selected."
    },
    {
      "name": "SelectGroup.title",
      "type": "string",
      "description": "The category header title text drawn in tiny capital letters to group and describe a nested sub-cluster of choices."
    },
    {
      "name": "SelectGroup.showDivider",
      "type": "boolean",
      "defaultValue": "false",
      "description": "When turned on, draws a thin horizontal divider line underneath that specific section block to separate it from following rows."
    }
  ]
};
