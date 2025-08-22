"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Table, THead, TBody, TR, TH, TD } from "@/components/common";

type Protocol = {
  id: string;
  name: string;
  regimen: string;
  intent: "Curative" | "Palliative" | "Adjuvant" | "Neoadjuvant";
};

const demoData: Protocol[] = [
  { id: "pr-001", name: "FOLFOX (CRC)", regimen: "Oxaliplatin/5-FU/LV", intent: "Adjuvant" },
  { id: "pr-002", name: "FOLFIRI (CRC)", regimen: "Irinotecan/5-FU/LV", intent: "Palliative" },
  { id: "pr-003", name: "AC-T (Breast)", regimen: "Doxorubicin/Cyclophosphamide → Paclitaxel", intent: "Adjuvant" },
  { id: "pr-004", name: "CHOP (NHL)", regimen: "Cyclophosphamide/Doxorubicin/Vincristine/Prednisone", intent: "Curative" },
  { id: "pr-005", name: "Cis/Etop (SCLC)", regimen: "Cisplatin/Etoposide", intent: "Curative" },
];

export default function ProtocolsPage() {
  const [rows] = React.useState<Protocol[]>(demoData);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>CDU Protocols</CardTitle>
          <CardDescription>Dummy list for navigation & layout testing.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH className="w-40">ID</TH>
                <TH>Name</TH>
                <TH>Regimen</TH>
                <TH className="w-36">Intent</TH>
                <TH className="w-28">Actions</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((r) => (
                <TR key={r.id}>
                  <TD className="font-mono text-xs">{r.id}</TD>
                  <TD className="font-medium">{r.name}</TD>
                  <TD>{r.regimen}</TD>
                  <TD>{r.intent}</TD>
                  <TD>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" onClick={() => alert("View " + r.id)}>View</Button>
                      <Button variant="ghost" size="sm" onClick={() => alert("Open regimen " + r.id)}>Open</Button>
                    </div>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-400">Showing {rows.length} items</span>
          <div className="flex gap-2">
            <Button variant="ghost">Prev</Button>
            <Button>Next</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
