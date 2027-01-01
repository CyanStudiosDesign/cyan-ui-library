import type { ComponentMeta } from "@/registry/types";

export const tableMeta: ComponentMeta = {
  "slug": "table",
  "title": "Table",
  "category": "layout",
  "gridSpan": "2x2",
  "description": "A semantic data table primitive with token-based styling, responsive overflow, captions, footers, and optional keyboard-activatable rows.",
  "installation": {
    "command": "cyan ui table",
    "manual": [
      "Copy the table folder into your local components/ui directory.",
      "Use TableContainer around wide tables to preserve responsive horizontal scrolling."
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
    "importCode": "import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from \"@/components/ui/table\";",
    "exampleCode": "import {\n  Table,\n  TableBody,\n  TableCell,\n  TableContainer,\n  TableHead,\n  TableHeader,\n  TableRow,\n} from \"@/components/ui/table\";\n\nconst invoices = [\n  { id: \"INV-001\", status: \"Paid\", amount: \"$250.00\" },\n  { id: \"INV-002\", status: \"Pending\", amount: \"$150.00\" },\n];\n\nexport default function TableDemo() {\n  return (\n    <TableContainer>\n      <Table>\n        <TableHeader>\n          <TableRow>\n            <TableHead>Invoice</TableHead>\n            <TableHead>Status</TableHead>\n            <TableHead className=\"text-right\">Amount</TableHead>\n          </TableRow>\n        </TableHeader>\n        <TableBody>\n          {invoices.map((invoice) => (\n            <TableRow key={invoice.id}>\n              <TableCell className=\"font-medium\">{invoice.id}</TableCell>\n              <TableCell>{invoice.status}</TableCell>\n              <TableCell className=\"text-right\">{invoice.amount}</TableCell>\n            </TableRow>\n          ))}\n        </TableBody>\n      </Table>\n    </TableContainer>\n  );\n}"
  },
  "composition": {
    "name": "TableContainer",
    "children": [
      {
        "name": "Table",
        "children": [
          {
            "name": "TableCaption"
          },
          {
            "name": "TableHeader",
            "children": [
              {
                "name": "TableRow",
                "children": [
                  {
                    "name": "TableHead"
                  }
                ]
              }
            ]
          },
          {
            "name": "TableBody",
            "children": [
              {
                "name": "TableRow",
                "children": [
                  {
                    "name": "TableCell"
                  }
                ]
              }
            ]
          },
          {
            "name": "TableFooter"
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "default",
      "title": "Default Table",
      "description": "A semantic invoice table with caption, header cells, body rows, and footer totals.",
      "demo": "TableDefaultPreview",
      "code": "import {\n  Table,\n  TableBody,\n  TableCell,\n  TableContainer,\n  TableHead,\n  TableHeader,\n  TableRow,\n} from \"@/components/ui/table\";\n\nconst invoices = [\n  { id: \"INV-001\", status: \"Paid\", amount: \"$250.00\" },\n  { id: \"INV-002\", status: \"Pending\", amount: \"$150.00\" },\n];\n\nexport default function TableDemo() {\n  return (\n    <TableContainer>\n      <Table>\n        <TableHeader>\n          <TableRow>\n            <TableHead>Invoice</TableHead>\n            <TableHead>Status</TableHead>\n            <TableHead className=\"text-right\">Amount</TableHead>\n          </TableRow>\n        </TableHeader>\n        <TableBody>\n          {invoices.map((invoice) => (\n            <TableRow key={invoice.id}>\n              <TableCell className=\"font-medium\">{invoice.id}</TableCell>\n              <TableCell>{invoice.status}</TableCell>\n              <TableCell className=\"text-right\">{invoice.amount}</TableCell>\n            </TableRow>\n          ))}\n        </TableBody>\n      </Table>\n    </TableContainer>\n  );\n}"
    },
    {
      "id": "interactive",
      "title": "Interactive Rows",
      "description": "Rows can opt into focus, hover, Enter, and Space activation for selectable data tables.",
      "demo": "TableInteractivePreview",
      "code": "import { useState } from \"react\";\nimport {\n  Table,\n  TableBody,\n  TableCell,\n  TableContainer,\n  TableHead,\n  TableHeader,\n  TableRow,\n} from \"@/components/ui/table\";\n\nconst teams = [\n  { name: \"Design Systems\", owner: \"Mira Chen\", velocity: \"+12%\" },\n  { name: \"Platform\", owner: \"Noah Singh\", velocity: \"+4%\" },\n  { name: \"Growth\", owner: \"Aya Brooks\", velocity: \"+18%\" },\n];\n\nexport default function InteractiveTableDemo() {\n  const [selectedTeam, setSelectedTeam] = useState(teams[0].name);\n\n  return (\n    <TableContainer>\n      <Table aria-label=\"Selectable team table\">\n        <TableHeader>\n          <TableRow>\n            <TableHead>Team</TableHead>\n            <TableHead>Owner</TableHead>\n            <TableHead className=\"text-right\">Velocity</TableHead>\n          </TableRow>\n        </TableHeader>\n        <TableBody>\n          {teams.map((team) => (\n            <TableRow\n              key={team.name}\n              interactive\n              selected={selectedTeam === team.name}\n              onClick={() => setSelectedTeam(team.name)}\n            >\n              <TableCell className=\"font-medium\">{team.name}</TableCell>\n              <TableCell>{team.owner}</TableCell>\n              <TableCell className=\"text-right\">{team.velocity}</TableCell>\n            </TableRow>\n          ))}\n        </TableBody>\n      </Table>\n    </TableContainer>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "interactive",
      "type": "boolean",
      "defaultValue": "false",
      "description": "TableRow prop that enables pointer affordance, focus visibility, and Enter/Space activation."
    },
    {
      "name": "selected",
      "type": "boolean",
      "defaultValue": "false",
      "description": "TableRow prop that marks a row as selected and applies selected row styling."
    },
    {
      "name": "scope",
      "type": "\"col\" | \"row\" | string",
      "defaultValue": "\"col\"",
      "description": "TableHead prop forwarded to the underlying th element for semantic header relationships."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom classes forwarded to every primitive so layout can be tailored per table."
    },
    {
      "name": "resizableColumns",
      "type": "boolean",
      "defaultValue": "true",
      "description": "DataTable prop enabling drag-to-resize column handles on header cells (double-click to reset)."
    },
    {
      "name": "reorderableColumns",
      "type": "boolean",
      "defaultValue": "true",
      "description": "DataTable prop enabling drag-and-drop column reordering."
    },
    {
      "name": "reorderableRows",
      "type": "boolean",
      "defaultValue": "true",
      "description": "DataTable prop adding a row drag handle with pointer and ArrowUp/ArrowDown reordering."
    }
  ]
};
