import Link from "next/link";
import Card from "@/components/ui/Card";

const regimens = [
  { id: "folfox", name: "FOLFOX (CRC)" },
  { id: "ac-t", name: "AC→T (Breast)" },
  { id: "r-chop", name: "R-CHOP (DLBCL)" },
];

export default function RegimensPage() {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-semibold mb-4">CDU • Regimens</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {regimens.map((r) => (
          <Link key={r.id} href={`/cdu/regimens/${r.id}`} className="block">
            <Card title={r.name} footer="View details">
              <p className="text-sm opacity-70">Open regimen details</p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
