export default function PalliativeCalculatorsPage() {
  const conversions = [
    { from: "Oral morphine 30 mg", to: "SC morphine 15 mg" },
    { from: "Oral morphine 30 mg", to: "Oral oxycodone 20 mg" },
    { from: "Oral morphine 30 mg", to: "Transdermal fentanyl 12 mcg/hr" },
  ];
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Palliative • Calculators</h1>
      <p className="opacity-70">Opioid equivalence quick reference</p>
      <ul className="space-y-2">
        {conversions.map((c,i) => (
          <li key={i} className="rounded-xl border p-3">
            <span className="font-medium">{c.from}</span> → {c.to}
          </li>
        ))}
      </ul>
    </section>
  );
}
