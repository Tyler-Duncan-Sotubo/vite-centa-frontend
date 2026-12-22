import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/legal-page";
import parts from "@/features/legal/data-protection.json";

export const metadata: Metadata = {
  title: "Data protection",
  description: "How CentaHR protects your employees’ data, and what each of us is responsible for.",
  alternates: { canonical: "/data-protection" },
};

export default function DataProtectionPage() {
  return <LegalPage title="Data protection" parts={parts} />;
}
