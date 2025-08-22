"use client";

import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button } from "@/components/common";

const cards = [
  {
    key: "breast",
    title: "Breast Cancer Screening",
    desc: "Mammography-based, age-based program overview.",
  },
  {
    key: "cervical",
    title: "Cervical Cancer Screening",
    desc: "Pap smear / HPV testing intervals & eligibility.",
  },
  {
    key: "crc",
    title: "Colorectal Cancer Screening",
    desc: "FOBT / FIT / colonoscopy pathways.",
  },
];

export default function ScreeningPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((c) => (
        <Card key={c.key} className="flex flex-col">
          <CardHeader>
            <CardTitle>{c.title}</CardTitle>
            <CardDescription>{c.desc}</CardDescription>
          </CardHeader>
          <CardContent className="grow">
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>Eligibility & intervals (placeholder)</li>
              <li>Contraindications (placeholder)</li>
              <li>Follow-up flow (placeholder)</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Link href={`/opd/screening/${c.key}`} className="w-full">
              <Button className="w-full">Open</Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
