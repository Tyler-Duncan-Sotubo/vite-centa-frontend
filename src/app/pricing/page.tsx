import type { Metadata } from "next";
import { Closing } from "@/components/site/closing";
import { Faq } from "@/components/site/product-parts";
import { PricingCalculator } from "@/features/pricing/calculator";
import { Trial } from "@/features/pricing/trial";

export const metadata: Metadata = {
  title: "HR and payroll software prices in Nigeria",
  description:
    "CentaHR costs from ₦800 a person a month. Tell us your team size and what you need, and see your exact bill. Free for 21 days, no card.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PricingCalculator />
      <Trial />
      <Faq
        items={[
          [
            "Who counts as a person?",
            "Everyone still working for you, including people on probation or on leave. People who have left don’t count, and you keep their records.",
          ],
          [
            "What happens to my bill when I hire someone?",
            "We count your staff each time a bill is due. Someone who joins halfway through a month is added to the next bill.",
          ],
          [
            "When does the minimum stop mattering?",
            "From 19 people on Starter, and from 24 on Growth or Pro. Below that you pay the plan’s minimum: ₦15,000, ₦35,000 or ₦60,000 a month.",
          ],
          [
            "How do I pay?",
            "By bank transfer, in naira. We email you the amount and the account details, and confirm when your payment arrives.",
          ],
          ["Can I change plan later?", "Yes, up or down. Write to us and we’ll move you."],
          [
            "What if a payment is late?",
            "You have eight more days with everything working. After that your account can be read but not changed until it’s paid. Nothing is deleted.",
          ],
        ]}
      />
      <Closing title="Three free weeks, then decide" />
    </>
  );
}
