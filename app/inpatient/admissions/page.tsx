export default function AdmissionsPage() {
  const checklist = [
    "Confirm diagnosis & reason for admission",
    "Medication reconciliation",
    "VTE risk & prophylaxis",
    "Infection screen / cultures as indicated",
    "Initial labs & imaging orders",
  ];
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Inpatient • Admissions</h1>
      <ol className="list-decimal pl-6 space-y-1">
        {checklist.map(i => (<li key={i}>{i}</li>))}
      </ol>
    </section>
  );
}
