import Link from "next/link";

const cardStyle: React.CSSProperties = {
  display: "block",
  padding: "16px",
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  textDecoration: "none",
  color: "#111827",
  background: "#fff",
  boxShadow: "0 1px 2px rgba(0,0,0,0.04)"
};

const cardTitle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 600,
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: 16,
  marginTop: 16,
};

export default function EducationPage() {
  const items = [
    { href: "/education/lessons/chemo-basics", label: "Chemo Basics" },
    { href: "/education/lessons/radiotherapy-intro", label: "Radiotherapy Intro" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
        Education
      </h1>
      <p style={{ color: "#6b7280" }}>Choose a lesson</p>

      <div style={gridStyle}>
        {items.map((it) => (
          <Link key={it.href} href={it.href} style={cardStyle}>
            <span style={cardTitle}>{it.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
