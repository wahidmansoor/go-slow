"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import clsx from "clsx";

type NavItem = { href: string; label: string; icon?: string; matchPrefix?: boolean };

const NAV: NavItem[] = [
  { href: "/",                label: "Home",           icon: "🏠" },
  { href: "/dashboard",       label: "Dashboard",      icon: "📊", matchPrefix: true },
  { href: "/cdu",             label: "CDU",            icon: "💉", matchPrefix: true },
  { href: "/clinical-tools",  label: "Clinical Tools", icon: "🧮", matchPrefix: true },
  { href: "/palliative-care", label: "Palliative Care",icon: "🌿", matchPrefix: true },
  { href: "/inpatient",       label: "Inpatient",      icon: "🏥", matchPrefix: true },
  { href: "/opd",             label: "OPD",            icon: "🩺", matchPrefix: true },
  { href: "/reports",         label: "Reports",        icon: "📈", matchPrefix: true },
  { href: "/education",       label: "Education",      icon: "🎓", matchPrefix: true },
  { href: "/settings",        label: "Settings",       icon: "⚙️", matchPrefix: true },
];

export default function Sidebar({
  open,
  onClose,
}: {
  open?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (open && onClose) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const NavLinks = (
    <nav className="px-2 py-2 space-y-1">
      {NAV.map((item) => {
        const isActive = item.matchPrefix
          ? pathname.startsWith(item.href)
          : pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition outline-none",
              isActive
                ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                : "hover:bg-black/5"
            )}
          >
            <span aria-hidden>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}

      {/* Handbook collapsible */}
      <details
        className="group rounded-md"
        open={pathname.startsWith("/handbook")}
      >
        <summary
          className={clsx(
            "flex items-center gap-2 cursor-pointer rounded-md px-3 py-2 text-sm outline-none",
            pathname.startsWith("/handbook")
              ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
              : "hover:bg-black/5"
          )}
        >
          <span aria-hidden>📖</span>
          <span>Handbook</span>
          <span className="ml-auto opacity-60 group-open:rotate-90 transition">›</span>
        </summary>

        <div className="mt-1 ml-7 space-y-1">
          <Link
            href="/handbook/medical-oncology"
            className={clsx(
              "block rounded-md px-3 py-1.5 text-sm",
              pathname.startsWith("/handbook/medical-oncology")
                ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                : "hover:bg-black/5"
            )}
          >
            Medical Oncology
          </Link>
          <Link
            href="/handbook/radiation-oncology"
            className={clsx(
              "block rounded-md px-3 py-1.5 text-sm",
              pathname.startsWith("/handbook/radiation-oncology")
                ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                : "hover:bg-black/5"
            )}
          >
            Radiation Oncology
          </Link>
          <Link
            href="/handbook/palliative-care-oncology"
            className={clsx(
              "block rounded-md px-3 py-1.5 text-sm",
              pathname.startsWith("/handbook/palliative-care-oncology")
                ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                : "hover:bg-black/5"
            )}
          >
            Palliative Care in Oncology
          </Link>
        </div>
      </details>
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden md:block w-64 shrink-0 border-r bg-[var(--color-surface)]/60 backdrop-blur-sm"
        aria-label="Primary"
      >
        <div className="px-4 py-4 text-lg font-semibold">OncoVista</div>
        {NavLinks}
      </aside>

      {/* Mobile drawer */}
      <div
        className={clsx(
          "md:hidden fixed inset-0 z-40 transition",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          className={clsx(
            "absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={onClose}
        />
        {/* Panel */}
        <aside
          className={clsx(
            "absolute left-0 top-0 h-full w-72 border-r bg-[var(--color-surface)] shadow-xl transition-transform",
            open ? "translate-x-0" : "-translate-x-full"
          )}
          role="dialog"
          aria-modal="true"
        >
          <div className="px-4 py-4 text-lg font-semibold flex items-center justify-between">
            <span>OncoVista</span>
            <button
              onClick={onClose}
              className="rounded-md px-2 py-1 text-sm hover:bg-black/5"
              aria-label="Close sidebar"
            >
              ✕
            </button>
          </div>
          {NavLinks}
        </aside>
      </div>
    </>
  );
}
