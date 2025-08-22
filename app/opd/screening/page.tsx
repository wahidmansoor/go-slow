import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/Table";

export default function OPDScreeningPage() {
  const programs = [
    { name: "Breast (Mammography)", who: "Women 40–74", interval: "Every 1–2 years", notes: "Clinical exam if symptomatic." },
    { name: "Cervical (Pap/HPV)", who: "Women 25–65", interval: "HPV q5y or Pap q3y", notes: "Stop at >65 if adequate prior screens." },
    { name: "Colorectal (FOBT/Colonoscopy)", who: "Adults 45–75", interval: "FOBT yearly or colonoscopy q10y", notes: "Earlier for high-risk." },
    { name: "Lung (LDCT)", who: "50–80, 20 pack-years, current/quit <15y", interval: "Annual", notes: "Shared decision-making." },
  ];
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">OPD • Screening Programs (Guidance)</h1>
      <Table>
        <THead>
          <TR>
            <TH>Program</TH>
            <TH>Target group</TH>
            <TH>Interval</TH>
            <TH>Notes</TH>
          </TR>
        </THead>
        <TBody>
          {programs.map((p) => (
            <TR key={p.name}>
              <TD className="font-medium">{p.name}</TD>
              <TD>{p.who}</TD>
              <TD>{p.interval}</TD>
              <TD>{p.notes}</TD>
            </TR>
          ))}
        </TBody>
      </Table>
      <p className="text-xs opacity-60 mt-3">For education and clinic guidance only — no patient data collected.</p>
    </section>
  );
}
