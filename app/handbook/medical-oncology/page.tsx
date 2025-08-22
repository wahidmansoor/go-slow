export default function HandbookMedicalOncology() {
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Handbook • Medical Oncology</h1>
      <article className="prose dark:prose-invert max-w-none">
        <h2>General Principles</h2>
        <ul>
          <li>Use evidence-based regimens (NCCN/ESMO/ASCO guidance).</li>
          <li>Assess performance status and organ function before therapy.</li>
          <li>Supportive care: antiemetics, growth factors, infection prophylaxis.</li>
        </ul>
        <h2>Common Topics</h2>
        <ul>
          <li>Adjuvant vs neoadjuvant chemotherapy.</li>
          <li>Targeted therapy (HER2, EGFR, ALK, etc.).</li>
          <li>Immunotherapy indications & immune-related AEs.</li>
        </ul>
        <p className="text-xs opacity-60">Educational guidance only — not for patient data entry.</p>
      </article>
    </section>
  );
}
