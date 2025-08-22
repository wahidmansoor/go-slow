export default function OPDReferralCriteriaPage() {
  const criteria = [
    { category: "Breast", referIf: "Palpable mass, skin/nipple changes, bloody discharge, BI-RADS ≥4" },
    { category: "Colorectal", referIf: "Positive FIT/FOBT, iron-deficiency anemia, rectal bleeding >4 weeks" },
    { category: "Lung", referIf: "Suspicious nodule on CXR/CT, hemoptysis, unexplained weight loss" },
    { category: "Urology", referIf: "Gross hematuria, persistent microscopic hematuria with risk factors" },
    { category: "General Red Flags", referIf: "Unintentional weight loss, night sweats, persistent pain >6 weeks" },
  ];
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">OPD • Referral Criteria (Guidance)</h1>
      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full border rounded-xl">
          <thead className="bg-gray-50 dark:bg-gray-900/30">
            <tr>
              <th className="text-left p-3 border-b">Category</th>
              <th className="text-left p-3 border-b">Refer if…</th>
            </tr>
          </thead>
          <tbody>
            {criteria.map((c) => (
              <tr key={c.category} className="odd:bg-black/0 even:bg-black/5 dark:even:bg-white/5">
                <td className="p-3 border-b font-medium">{c.category}</td>
                <td className="p-3 border-b">{c.referIf}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs opacity-60 mt-3">Guidance only — no patient identifiers or data captured.</p>
    </section>
  );
}
