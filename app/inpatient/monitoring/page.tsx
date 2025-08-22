import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/Table";

export default function MonitoringPage() {
  const rows = [
    { time: "08:00", hr: 88, bp: "118/72", rr: 16, temp: 36.8, spo2: "98%" },
    { time: "12:00", hr: 92, bp: "122/76", rr: 18, temp: 37.0, spo2: "97%" },
  ];
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Inpatient • Monitoring</h1>
      <Table>
        <THead>
          <TR>
            <TH>Time</TH>
            <TH>HR</TH>
            <TH>BP</TH>
            <TH>RR</TH>
            <TH>Temp</TH>
            <TH>SpO₂</TH>
          </TR>
        </THead>
        <TBody>
          {rows.map((r) => (
            <TR key={r.time}>
              <TD>{r.time}</TD>
              <TD>{r.hr}</TD>
              <TD>{r.bp}</TD>
              <TD>{r.rr}</TD>
              <TD>{r.temp} °C</TD>
              <TD>{r.spo2}</TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </section>
  );
}
