import Link from "next/link";
import Card from "@/components/ui/Card";

const items = [
  { href: "/cdu/protocols", title: "CDU", desc: "Protocols, regimens, emergencies" },
  { href: "/inpatient/monitoring", title: "Inpatient", desc: "Monitoring, orders, reports" },
  { href: "/palliative-care/symptoms", title: "Palliative Care", desc: "Symptoms, emergencies, calculators" },
  { href: "/opd/screening", title: "OPD Guidance", desc: "Screening & referral criteria" },
  { href: "/handbook/medical-oncology", title: "Handbook", desc: "Medical, Radiation, Palliative in Oncology" },
  { href: "/clinical-tools/calculators", title: "Clinical Tools", desc: "Calculators & note helpers" },
];

export default function DashboardPage() {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">OncoVista • Guidance Dashboard</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x) => (
          <Link key={x.href} href={x.href} className="block">
            <Card title={x.title} footer="Open">
              <p className="text-sm opacity-70">{x.desc}</p>
            </Card>
          </Link>
        ))}
      </div>
      <p className="text-xs opacity-60 mt-4">Guidance-only navigation • No patient data captured.</p>
    </section>
  );
}
