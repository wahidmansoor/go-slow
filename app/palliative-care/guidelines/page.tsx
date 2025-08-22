export default function PalliativeGuidelinesPage() {
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Palliative • Guidelines</h1>
      <article className="prose dark:prose-invert max-w-none">
        <h2>Principles</h2>
        <ul>
          <li>Patient-centered goals of care and clear communication.</li>
          <li>Pre-empt constipation with all opioids; consider antiemetic prophylaxis.</li>
          <li>Non-pharmacologic measures first where feasible.</li>
        </ul>
        <h2>Pain (quick outline)</h2>
        <ol>
          <li>Start regular opioid + breakthrough (10–15% of total daily dose).</li>
          <li>Add adjuvants for neuropathic/bone pain when indicated.</li>
          <li>Reassess frequently; titrate to function, not just numbers.</li>
        </ol>
        <h2>Documentation</h2>
        <p>Record indication, targets, rescue plan, and follow-up interval.</p>
      </article>
    </section>
  );
}
