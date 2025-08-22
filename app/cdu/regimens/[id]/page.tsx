type Props = { params: { id: string } };

const mock = {
  "folfox": { cycles: 12, notes: "Oxaliplatin + 5FU + LV" },
  "ac-t":  { cycles: 8,  notes: "Doxorubicin/Cyclophosphamide → Paclitaxel" },
  "r-chop":{ cycles: 6,  notes: "Rituximab + CHOP" },
} as const;

export default function RegimenDetail({ params }: Props) {
  const data = (mock as any)[params.id] ?? { cycles: "—", notes: "Not found" };
  return (
    <section className="p-6 space-y-2">
      <h1 className="text-2xl font-semibold">Regimen: {params.id.toUpperCase()}</h1>
      <p><span className="font-medium">Planned cycles:</span> {data.cycles}</p>
      <p><span className="font-medium">Notes:</span> {data.notes}</p>
    </section>
  );
}
