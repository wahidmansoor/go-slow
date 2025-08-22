"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const TABS = [
  { href: "/handbook/medical-oncology", label: "Medical Oncology" },
  { href: "/handbook/radiation-oncology", label: "Radiation Oncology" },
  { href: "/handbook/palliative-care-oncology", label: "Palliative Care" },
];

export default function HandbookLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <section className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Oncology Handbook</h1>
      <nav className="flex gap-4 border-b pb-2">
        {TABS.map((tab) => {
          const active = pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={clsx(
                "px-3 py-1 rounded-md text-sm font-medium",
                active
                  ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                  : "hover:bg-black/5"
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
      <div>{children}</div>
    </section>
  );
}
