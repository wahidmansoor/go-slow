"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Table, THead, TBody, TR, TH, TD } from "@/components/common";

type VitalsRow = {
  bed: string;
  patient: string;
  hr: number;    // bpm
  bp: string;    // mmHg
  rr: number;    // /min
  temp: number;  // °C
  spo2: number;  // %
};

const demo: VitalsRow[] = [
  { bed: "A-01", patient: "Demo, A.", hr: 78,  bp: "118/72", rr: 16, temp: 36.8, spo2: 98 },
  { bed: "A-02", patient: "Demo, B.", hr: 92,  bp: "132/84", rr: 18, temp: 37.3, spo2: 96 },
  { bed: "B-03", patient: "Demo, C.", hr: 64,  bp: "110/68", rr: 14, temp: 36.5, spo2: 99 },
  { bed: "B-04", patient: "Demo, D.", hr: 110, bp: "145/90", rr: 22, temp: 38.1, spo2: 93 },
];

export default function InpatientMonitoringPage() {
  const [rows] = React.useState<VitalsRow[]>(demo);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Inpatient Monitoring</CardTitle>
          <CardDescription>Dummy vitals grid for layout & navigation testing.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH className="w-20">Bed</TH>
                <TH>Patient</TH>
                <TH className="w-24">HR</TH>
                <TH className="w-28">BP</TH>
                <TH className="w-24">RR</TH>
                <TH className="w-24">Temp</TH>
                <TH className="w-24">SpO₂</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((r) => (
                <TR key={r.bed}>
                  <TD className="font-mono text-xs">{r.bed}</TD>
                  <TD className="font-medium">{r.patient}</TD>
                  <TD>{r.hr} bpm</TD>
                  <TD>{r.bp}</TD>
                  <TD>{r.rr} /min</TD>
                  <TD>{r.temp.toFixed(1)} °C</TD>
                  <TD>{r.spo2}%</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
