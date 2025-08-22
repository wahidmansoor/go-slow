export default function InpatientReportsPage() {
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Inpatient • Reports</h1>
      <button className="rounded-lg border px-4 py-2 hover:shadow">Export CSV</button>
      <button className="rounded-lg border px-4 py-2 hover:shadow">Export PDF</button>
    </section>
  );
}
