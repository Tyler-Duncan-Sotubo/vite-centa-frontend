import type { Metadata } from "next";
import { Closing } from "@/components/site/closing";
import { Faq } from "@/components/site/product-parts";
import { Section, SectionHead } from "@/components/ui/section";
import { H1, Text } from "@/components/ui/type";
import { ContactForm } from "@/features/company/contact-form";
import { OfficeClocks } from "@/features/company/office-clocks";
import { LINKS, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us in Lagos and Croydon",
  description:
    "Ask about HR and payroll for your business, book a demo or get help with your account. Offices in Croydon and Lagos.",
  alternates: { canonical: "/contact" },
};

const INK = "#2f4668";

const WAYS = [
  {
    label: "Book a demo",
    href: LINKS.demo,
    text: "Pick a time and bring your questions.",
  },
  {
    label: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
    text: "If you’d rather write from your own inbox.",
  },
  {
    label: "Read the help centre",
    href: LINKS.help,
    text: "Step-by-step guides for you, your managers and your staff.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="section hero" style={{ background: "var(--color-sky)" }}>
        <div className="wrap split items-start gap-x-20 gap-y-14">
          <div className="stack flex-[1_1_min(400px,100%)] gap-[26px]">
            <H1 width={600}>Talk to the people who build it</H1>
            <Text color={INK} width="40ch">
              Ask about payroll, moving your staff over, or anything else that’s on your mind.
            </Text>
            <ul className="mt-3 w-full max-w-[460px]">
              {WAYS.map((way) => (
                <li key={way.href} className="border-t border-[#a9bfe0] py-4">
                  <a
                    href={way.href}
                    className="inline-block break-words py-1 text-[18px] font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]"
                  >
                    {way.label}
                  </a>
                  <p className="mt-0.5 text-[16px] leading-normal" style={{ color: INK }}>
                    {way.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="enter min-w-0 flex-[1.3_1_min(500px,100%)]">
            <ContactForm />
          </div>
        </div>
      </section>

      <Section id="offices">
        <SectionHead
          title="Or come and find us"
          text="We have an office in Croydon and one in Lagos. Send a message before you visit, so the right person is in."
          textWidth="42ch"
        />
        <OfficeClocks ink="var(--color-ink-2)" />
      </Section>

      <Faq
        title="Before you write"
        items={[
          [
            "Do I need a demo before I can try it?",
            "No. You can start the 21-day trial by yourself, with every module switched on, and book a demo whenever you like.",
          ],
          [
            "Can you help us move from spreadsheets?",
            "Yes. You can upload your own staff spreadsheet, and our support team can load your opening leave balances for you.",
          ],
          [
            "My company uses CentaHR and my details are wrong. Can you change them?",
            "Please ask your HR team. Your employer looks after your record and decides who can change it.",
          ],
          [
            "Something isn’t working. What should I send?",
            "Your company’s name, what you were doing and what you saw on the screen. A picture helps too, and you can attach one if you email us.",
          ],
        ]}
      />
      <Closing title="Or start now and ask us later" />
    </>
  );
}
