import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/legal-page";
import parts from "@/features/legal/terms.json";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms you agree to when you use CentaHR: your account, your staff’s data, payment, cancelling and what we’re each responsible for.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" parts={parts}>
      <p>
        Welcome to CentaHR (“<strong>us</strong>”, “<strong>we</strong>”, or “<strong>our</strong>
        ”). These Terms of Service (“<strong>Terms</strong>”) govern your use of our website (the “
        <strong>Service</strong>”) and any related products or services provided by us. By using the
        Service, you agree to be bound by these Terms. Some parts of the Service are billed on a
        subscription basis (“<strong>Subscription(s)</strong>”). You will be billed in advance on a
        recurring subscription that you choose.
      </p>
      <p>
        By accessing or using the Service you agree to be bound by these Terms. If you disagree with
        any part of the terms then you may not access the Service.
      </p>
    </LegalPage>
  );
}
