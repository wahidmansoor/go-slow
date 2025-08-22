import Link from "next/link";

const pill: React.CSSProperties = {
  display: "inline-block",
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid #e5e7eb",
  textDecoration: "none",
  color: "inherit",
};

export default function CDUPage() {
  const items = [
    { href: "/cdu/protocols",      label: "Chemotherapy Protocols" },
    { href: "/cdu/regimens",       label: "Regimens" },
    { href: "/cdu/premeds",        label: "Premedications" },
    { href: "/cdu/toxicity",       label: "Toxicity Guidance" },
    { href: "/cdu/emergencies",    label: "Emergencies" },
    { href: "/cdu/checklist",      label: "Nursing/Unit Checklist" },
    { href: "/cdu/calculators",    label: "Calculators" },
    { href: "/cdu/treatment-plan", label: "Treatment Plan (Guidance)" },
    { href: "/cdu/exports",        label: "Exports (Guidance)" },
    { href: "/cdu/references",     label: "References" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
        Chemotherapy Day Unit (CDU)
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 12 }}>
        Choose a section
      </p>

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
