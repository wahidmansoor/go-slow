const emergencies = [
  { name: "Bleeding", tip: "Tranexamic acid, local measures, palliative sedation if catastrophic." },
  { name: "Airway obstruction", tip: "Steroids, stenting, urgent RT if feasible; comfort measures." },
  { name: "Spinal cord compression", tip: "Dexamethasone, MRI, urgent RT or surgical consult." },
  { name: "Seizures", tip: "Benzodiazepines, anticonvulsants, supportive care." },
];

export default function PalliativeEmergenciesPage() {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Palliative • Emergencies</h1>
      <div className="space-y-3">
        {emergencies.map(e => (
          <div key={e.name} className="rounded-xl border p-4">
            <div className="font-medium">{e.name}</div>
            <p className="text-sm opacity-70">{e.tip}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
