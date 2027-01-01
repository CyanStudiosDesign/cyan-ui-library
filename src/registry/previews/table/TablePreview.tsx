"use client";

import { useState } from "react";
import Badge from "@/components/ui/badge";
import {
  DataTable,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  {
    id: "INV-001",
    status: "Paid",
    method: "Credit Card",
    amount: "$250.00",
  },
  {
    id: "INV-002",
    status: "Pending",
    method: "PayPal",
    amount: "$150.00",
  },
  {
    id: "INV-003",
    status: "Failed",
    method: "Bank Transfer",
    amount: "$350.00",
  },
  {
    id: "INV-004",
    status: "Paid",
    method: "Credit Card",
    amount: "$450.00",
  },
];

const teams = [
  {
    name: "Design Systems",
    owner: "Mira Chen",
    health: "Stable",
    velocity: "+12%",
  },
  {
    name: "Platform",
    owner: "Noah Singh",
    health: "Review",
    velocity: "+4%",
  },
  {
    name: "Growth",
    owner: "Aya Brooks",
    health: "Stable",
    velocity: "+18%",
  },
];

export function TableDefaultPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <DataTable
        data={invoices}
        pageSize={4}
        resizableColumns
        reorderableColumns
        reorderableRows
        columns={[
          { key: "id", header: "Invoice", sortable: true },
          {
            key: "status",
            header: "Status",
            sortable: true,
            render: (val: unknown) => <StatusBadge status={String(val)} />,
          },
          { key: "method", header: "Method", sortable: true },
          { key: "amount", header: "Amount", align: "right", sortable: true },
        ]}
      />
    </div>
  );
}

export function TableInteractivePreview() {
  const [selectedTeam, setSelectedTeam] = useState(teams[0]?.name);

  return (
    <div className="w-full max-w-2xl space-y-3">
      <TableContainer>
        <Table aria-label="Selectable team table">
          <TableHeader>
            <TableRow>
              <TableHead>Team</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Health</TableHead>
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
                <TableCell className="text-fg-muted">{team.owner}</TableCell>
                <TableCell>
                  <Badge
                    variant={team.health === "Stable" ? "success" : "warning"}
                    severity="outline"
                    size="sm"
                  >
                    {team.health}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">
                  {team.velocity}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <p className="text-sm text-fg-muted">
        Selected row: <span className="font-medium text-fg">{selectedTeam}</span>
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Paid") {
    return (
      <Badge variant="success" severity="outline" size="sm">
        Paid
      </Badge>
    );
  }

  if (status === "Pending") {
    return (
      <Badge variant="warning" severity="outline" size="sm">
        Pending
      </Badge>
    );
  }

  return (
    <Badge variant="error" severity="outline" size="sm">
      Failed
    </Badge>
  );
}
