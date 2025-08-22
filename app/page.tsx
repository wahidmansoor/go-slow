// app/page.tsx
import Link from "next/link";
import { Button } from "@/components/common";

export default function LandingPage() {
  return (
    <main className="p-12 flex flex-col items-center justify-center min-h-[80vh] text-center space-y-6">
      <h1 className="text-4xl font-bold">OncoVista</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl">
        Your Oncology Clinical Decision Support Platform — guidance, protocols, and calculators at your fingertips.
      </p>
      <Link href="/dashboard">
        <Button>Enter Dashboard</Button>
      </Link>
      <p className="text-xs opacity-60">Guidance only • No patient data captured</p>
    </main>
  );
}
