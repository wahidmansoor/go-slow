import * as React from "react";

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return <section className="p-6 w-full">{children}</section>;
}
