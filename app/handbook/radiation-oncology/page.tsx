export default function HandbookRadiationOncology() {
  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Handbook • Radiation Oncology</h1>
      <article className="prose dark:prose-invert max-w-none">
        <h2>General Principles</h2>
        <ul>
          <li>Indications include curative, adjuvant, neoadjuvant, and palliative intent.</li>
          <li>Always consider normal tissue tolerance and organ-at-risk constraints.</li>
          <li>Multidisciplinary decision-making is essential.</li>
        </ul>
        <h2>Key Topics</h2>
        <ul>
          <li>External beam radiotherapy (EBRT): IMRT, VMAT, SBRT.</li>
          <li>Brachytherapy: cervix, prostate, breast boosts.</li>
          <li>Acute toxicities: skin, mucosa, GI/GU; manage with supportive care.</li>
          <li>Late effects: fibrosis, lymphedema, second malignancy risk.</li>
        </ul>
        <p className="text-xs opacity-60">Educational guidance only — not for clinical records.</p>
      </article>
    </section>
  );
}
