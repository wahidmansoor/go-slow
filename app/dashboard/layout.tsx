import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OncoVista",
  description: "OncoVista Oncology Platform",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
