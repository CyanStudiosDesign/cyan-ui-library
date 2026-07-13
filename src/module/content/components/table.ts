import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  { id: "INV-001", status: "Paid", amount: "$250.00" },
  { id: "INV-002", status: "Pending", amount: "$150.00" },
];

export default function TableDemo() {
  return (
    <TableContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.id}</TableCell>
              <TableCell>{invoice.status}</TableCell>
              <TableCell className="text-right">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}`;

export const tableDoc: ComponentDoc = {
  slug: "table",
  title: "Table",
  description:
    "A semantic data table primitive with token-based styling, responsive overflow, captions, footers, and optional keyboard-activatable rows.",

  installation: {
    command: "cyan add table",
    manual: [
      "Copy the table folder into your local components/ui directory.",
      "Use TableContainer around wide tables to preserve responsive horizontal scrolling.",
    ],
  },

  usage: {
    importCode: `import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "@/components/ui/table";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
    name: "TableContainer",
    children: [
      {
        name: "Table",
        children: [
          { name: "TableCaption" },
          {
            name: "TableHeader",
            children: [{ name: "TableRow", children: [{ name: "TableHead" }] }],
          },
          {
            name: "TableBody",
            children: [{ name: "TableRow", children: [{ name: "TableCell" }] }],
          },
          { name: "TableFooter" },
        ],
      },
    ],
  },

  examples: [
    {
      id: "default",
      title: "Default Table",
      description:
        "A semantic invoice table with caption, header cells, body rows, and footer totals.",
      previewKey: "table-default",
      code: defaultExampleCode,
    },
    {
      id: "interactive",
      title: "Interactive Rows",
      description:
        "Rows can opt into focus, hover, Enter, and Space activation for selectable data tables.",
      previewKey: "table-interactive",
      code: `import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const teams = [
  { name: "Design Systems", owner: "Mira Chen", velocity: "+12%" },
  { name: "Platform", owner: "Noah Singh", velocity: "+4%" },
  { name: "Growth", owner: "Aya Brooks", velocity: "+18%" },
];

export default function InteractiveTableDemo() {
  const [selectedTeam, setSelectedTeam] = useState(teams[0].name);

  return (
    <TableContainer>
      <Table aria-label="Selectable team table">
        <TableHeader>
          <TableRow>
            <TableHead>Team</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead className="text-right">Velocity</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {teams.map((team) => (
            <TableRow
              key={team.name}
              interactive
              selected={selectedTeam === team.name}
              onClick={() => setSelectedTeam(team.name)}
            >
              <TableCell className="font-medium">{team.name}</TableCell>
              <TableCell>{team.owner}</TableCell>
              <TableCell className="text-right">{team.velocity}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}`,
    },
  ],

  props: [
    {
      name: "interactive",
      type: "boolean",
      defaultValue: "false",
      description:
        "TableRow prop that enables pointer affordance, focus visibility, and Enter/Space activation.",
    },
    {
      name: "selected",
      type: "boolean",
      defaultValue: "false",
      description:
        "TableRow prop that marks a row as selected and applies selected row styling.",
    },
    {
      name: "scope",
      type: '"col" | "row" | string',
      defaultValue: '"col"',
      description:
        "TableHead prop forwarded to the underlying th element for semantic header relationships.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom classes forwarded to every primitive so layout can be tailored per table.",
    },
  ],
};
