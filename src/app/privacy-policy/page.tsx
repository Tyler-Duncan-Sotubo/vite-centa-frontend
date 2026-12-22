import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/legal-page";
import parts from "@/features/legal/privacy-policy.json";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What CentaHR collects, how we use it, who we share it with and your choices.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy policy" parts={parts} />;
}
