import type { Metadata } from "next";
import { Closing } from "@/components/site/closing";
import { Faq } from "@/components/site/product-parts";
import { StructuredData } from "@/components/site/structured-data";
import { Areas } from "@/features/home/areas";
import { Audience } from "@/features/home/audience";
import { Culture } from "@/features/home/culture";
import { Customers } from "@/features/home/customers";
import { Hero } from "@/features/home/hero";
import { Integrations } from "@/features/home/integrations";
import { Month } from "@/features/home/month";
import { PhoneApp } from "@/features/home/phone-app";
import { Plans } from "@/features/home/plans";
import { Salary } from "@/features/home/salary";
import { Story } from "@/features/home/story";
import { homeFacts } from "@/lib/facts";
import { DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const QUESTIONS: [string, string][] = [
  [
    "How long is the free trial?",
    "21 days, with every module switched on, so you can run a real month.",
  ],
  [
    "Does CentaHR pay my staff for me?",
    "You stay in control of the money. CentaHR works out the pay run and gives you a bank advice to pay from your own bank.",
  ],
  [
    "Can I bring my staff list with me?",
    "Yes. Upload your own spreadsheet, or add people with just a name, email and start date.",
  ],
  [
    "Is PAYE worked out under the new tax law?",
    "Yes. CentaHR uses the Nigeria Tax Act 2025 bands, with pension, NHF and rent relief taken off first.",
  ],
  [
    "Can HR or managers read staff chats?",
    "No. Only the people in a chat can read it. If someone reports a message, HR sees that message, who sent it and who reported it, and nothing else from the chat.",
  ],
  [
    "What happens if my team grows?",
    "You pay for active employees each month, so the price follows your team.",
  ],
];

export default function HomePage() {
  return (
    <>
      <StructuredData facts={homeFacts(DESCRIPTION)} />
      <Hero />
      <Customers />
      <Month />
      <Culture />
      <Areas />
      <Integrations />
      <Salary />
      <Audience />
      <Story />
      <PhoneApp />
      <Plans />
      <Faq
        title="Questions people ask first"
        items={QUESTIONS}
        open={2}
        bg="#ffffff"
        className="pb-[120px] pt-10"
      />
      <Closing title="Run next month on CentaHR" />
    </>
  );
}
