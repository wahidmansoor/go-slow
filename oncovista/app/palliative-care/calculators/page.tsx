"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button } from "@/components/common";

type Route = "oral" | "iv";

function round(value: number, dp = 1) {
  const f = Math.pow(10, dp);
  return Math.round(value * f) / f;
}

/**
 * Simple equianalgesic morphine converter (demo-only):
 * - Morphine IV : Oral ≈ 1 : 3
 * - Breakthrough dose (BT) ≈ 10% of total daily ORAL morphine
 * This is a placeholder for UI/testing — NOT for clinical use.
 */
export default function MorphineConverterPage() {
  const [fromRoute, setFromRoute] = React.useState<Route>("oral");
  const [toRoute, setToRoute] = React.useState<Route>("iv");
  const [dailyDose, setDailyDose] = React.useState<string>("60"); // mg/24h
  const [result, setResult] = React.useState<{ dose: number; bt: number } | null>(null);

  React.useEffect(() => {
    if (fromRoute === toRoute) {
      // If same route selected, auto-flip "to" route for demo ergonomics
      setToRoute(fromRoute === "oral" ? "iv" : "oral");
    }
  }, [fromRoute, toRoute]);

  const convert = () => {
    const dose = parseFloat(dailyDose);
    if (!isFinite(dose) || dose <= 0) {
      setResult(null);
      return;
    }

    // Normalize to ORAL daily morphine
    const oralDaily = fromRoute === "oral" ? dose : dose * 3; // IV→Oral x3

    // Convert to target route
    const toDaily =
      toRoute === "oral"
        ? oralDaily
        : oralDaily / 3; // Oral→IV ÷3

    // Breakthrough suggestion: 10% of ORAL daily morphine
    const bt = oralDaily * 0.10;

    setResult({ dose: round(toDaily, 1), bt: round(bt, 1) });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Morphine Dose Converter (Demo)</CardTitle>
          <CardDescription>Equianalgesic approximation for UI testing. Not for clinical use.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="dose" className="text-sm font-medium">Total daily dose</label>
              <input
                id="dose"
                type="number"
                inputMode="decimal"
                min="0"
                value={dailyDose}
                onChange={(e) => setDailyDose(e.target.value)}
                className="h-10 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3"
                placeholder="mg per 24h"
              />
              <span className="text-xs text-zinc-500">mg / 24h</span>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">From route</label>
              <select
                value={fromRoute}
                onChange={(e) => setFromRoute(e.target.value as Route)}
                className="h-10 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3"
              >
                <option value="oral">Oral morphine (mg/24h)</option>
                <option value="iv">IV morphine (mg/24h)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">To route</label>
              <select
                value={toRoute}
                onChange={(e) => setToRoute(e.target.value as Route)}
                className="h-10 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3"
              >
                <option value="oral">Oral morphine (mg/24h)</option>
                <option value="iv">IV morphine (mg/24h)</option>
              </select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex items-center gap-3">
          <Button onClick={convert}>Convert</Button>
          {result && (
            <div className="text-sm">
              <div className="font-medium">
                Target dose ({toRoute.toUpperCase()}): <span className="tabular-nums">{result.dose}</span> mg/24h
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                Breakthrough suggestion (10% oral daily): <span className="tabular-nums">{result.bt}</span> mg per dose
              </div>
            </div>
          )}
        </CardFooter>
      </Card>

      <Card className="text-sm">
        <CardHeader>
          <CardTitle>Notes</CardTitle>
          <CardDescription>For demonstration only</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <ul className="list-disc pl-5 space-y-1">
            <li>Uses a simplified IV↔Oral morphine ratio of 1:3.</li>
            <li>Breakthrough dose displayed = 10% of <em>oral</em> daily morphine.</li>
            <li>Always apply clinical judgment and local guidelines for real patients.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
