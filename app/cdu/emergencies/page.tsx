const items = [
  { name: "Anaphylaxis", blurb: "Immediate IM adrenaline, airway/IV access." },
  { name: "Neutropenic sepsis", blurb: "Antibiotics within 1 hour. Fluids, cultures." },
  { name: "Tumor lysis syndrome", blurb: "Aggressive fluids, rasburicase if indicated." },
];

export default function EmergenciesPage() {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">CDU • Emergencies</h1>
      <div className="space-y-3">
        {items.map(x => (
          <div key={x.name} className="rounded-xl border p-4">
            <div className="font-medium">{x.name}</div>
            <div className="text-sm opacity-70">{x.blurb}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
