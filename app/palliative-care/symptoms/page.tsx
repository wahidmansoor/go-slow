export default function PalliativeSymptomsPage() {
  const symptoms = [
    { name: "Pain", tip: "Start with regular opioid + breakthrough; add adjuvants." },
    { name: "Dyspnea", tip: "Opioids, fan, positioning; consider steroids if airway edema." },
    { name: "Nausea/Vomiting", tip: "Match antiemetic to mechanism (dopamine/serotonin/anticholinergic)." },
    { name: "Constipation", tip: "Stimulant + softener; always co-prescribe with opioids." },
    { name: "Anxiety/Delirium", tip: "Non-pharm first; haloperidol if needed." },
  ];
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Palliative • Symptoms</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {symptoms.map(s => (
          <div key={s.name} className="rounded-xl border p-4">
            <div className="font-medium">{s.name}</div>
            <p className="text-sm opacity-70">{s.tip}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
