import Link from "next/link";

const pill: React.CSSProperties = {
  display: "inline-block",
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid #e5e7eb",
  textDecoration: "none",
  color: "inherit",
};

export default function OPDPage() {
  const items = [
    { href: "/opd/screening",         label: "Screening" },
    { href: "/opd/referral-criteria", label: "Referral Criteria" },
    { href: "/opd/clinic-checklist",  label: "Clinic Checklist" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
        Outpatient Department (OPD)
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 12 }}>
        Choose a section
      </p>

      {/* Quick links header only */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {items.map((it) => (
          <Link key={it.href} href={it.href} style={pill}>
            {it.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
