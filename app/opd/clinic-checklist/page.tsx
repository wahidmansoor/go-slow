export default function OPDClinicChecklistPage() {
  const checklist = [
    "Confirm patient identity & appointment reason",
    "Review referral notes or prior records (if available)",
    "Check vitals & basic observations",
    "Ensure cancer screening eligibility assessed",
    "Provide education materials / next steps",
    "Document plan in clinic workflow (no patient data stored here)",
  ];
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">OPD • Clinic Workflow Checklist</h1>
      <ul className="list-disc pl-6 space-y-1">
        {checklist.map(item => <li key={item}>{item}</li>)}
      </ul>
      <p className="text-xs opacity-60 mt-3">Guidance only — no patient data collected or stored.</p>
    </section>
  );
}
