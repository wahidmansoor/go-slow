"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark =
      document.documentElement.classList.contains("dark") ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const newDark = !dark;
    setDark(newDark);
    document.documentElement.classList.toggle("dark", newDark);
    // (optional) persist: localStorage.setItem("ov-theme", newDark ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-30 border-b bg-[var(--ov-surface, var(--color-surface))]/80 backdrop-blur supports-[backdrop-filter]:bg-[var(--ov-surface, var(--color-surface))]/60">
      <div className="flex items-center gap-3 px-4 py-3">
        {/* Hamburger on mobile */}
        <button
          onClick={onMenu}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/5"
          aria-label="Open sidebar"
        >
          <span className="block h-0.5 w-5 bg-current"></span>
          <span className="block h-0.5 w-5 bg-current mt-1.5"></span>
          <span className="block h-0.5 w-5 bg-current mt-1.5"></span>
        </button>

        <div className="font-semibold">OncoVista</div>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-xl p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            aria-label="Toggle theme"
            title={dark ? "Switch to light" : "Switch to dark"}
          >
            {dark ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-zinc-700" />}
          </button>

          <div className="text-xs text-black/60 dark:text-white/60">
            Tailwind v4 is live 🎉
          </div>
        </div>
      </div>
    </header>
  );
}
