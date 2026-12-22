import type { Metadata } from "next";
import Image from "next/image";
import lesson from "@/assets/screens/lesson.webp";
import rota from "@/assets/screens/rota.webp";
import shoutout from "@/assets/screens/shoutout-card.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Crop, Screen } from "@/components/ui/media";
import { Section, SectionHead } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { DecemberLeave } from "@/features/solutions/december-leave";
import { TeamCost } from "@/features/solutions/team-cost";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "HR and payroll software for shops and retail",
  description:
    "Plan the shop rota, see who’s late, block leave on your busiest days, train the counter and pay everyone right at month end.",
  alternates: { canonical: "/solutions/shops-and-retail" },
};

const { tint, tintInk } = SOLUTIONS.shops;

const COURSES = [
  ["Customer Service: Essentials", "14 lessons"],
  ["Selling in Store", "8 lessons"],
  ["Customer Service: Difficult Situations", "11 lessons"],
  ["Fraud, Theft and Cash Handling", "8 lessons"],
];

export default function ShopsPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="Keep the shop floor covered"
        titleWidth={680}
        text="HR and payroll software for shops. Plan who’s on, see who’s late, and pay everyone right at the end of the month."
        textWidth="34ch"
      >
        <Crop
          src={rota}
          alt="The Rota page: seven people at the Ikeja branch, with morning, afternoon and full-day shifts from Monday to Saturday"
          box={[92, 138, 1346, 802]}
        />
      </PageHero>

      <Section bg="var(--color-mist)">
        <SectionHead
          title="Keep everyone in when it’s busy"
          titleWidth={620}
          text="Tap a day in December to block it, then see what happens to Zainab’s request."
          textWidth="38ch"
        />
        <DecemberLeave />
      </Section>

      <Section bg="#0a1c20">
        <SectionHead
          title="Train the counter before the rush"
          titleWidth={640}
          text="Short lessons set in Nigerian shops. Staff take them on a quiet morning and stop when a customer walks in."
          textColor="var(--color-panel-ink)"
        />
        <Screen
          src={lesson}
          alt="A lesson slide: a wedding cake arrived three hours late, and two people apologise in different ways"
        />
        <ul className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-12 gap-y-6">
          {COURSES.map(([name, lessons]) => (
            <li key={name}>
              <strong className="block text-[17px] font-semibold">{name}</strong>
              <span className="text-[16px] text-panel-ink">{lessons}</span>
            </li>
          ))}
        </ul>
        <Text className="mt-9" width="70ch" color="var(--color-panel-ink)">
          Run your shop on SalesCenta? There are four more courses for your till, sales and stock
          teams.
        </Text>
      </Section>

      <Section>
        <div className="split">
          <div className="stack flex-[1_1_min(360px,100%)]">
            <H2 width={480}>Notice a good Saturday</H2>
            <Text>
              Someone calmed a difficult customer, or stayed until the count was finished. Say so on
              the feed, where every branch can see it.
            </Text>
            <Text>It counts as praise when their review comes round.</Text>
          </div>
          <div className="min-w-0 flex-[1.2_1_min(460px,100%)]">
            <Image
              src={shoutout}
              alt="A shoutout from Amara Okafor to Chidi Nwosu for Customer first, with 14 claps and 5 comments"
              sizes="(max-width: 560px) 92vw, 500px"
              quality={85}
              className="screen mx-auto max-w-[500px]"
            />
          </div>
        </div>
      </Section>

      <TeamCost
        title="What it costs for your shop"
        plan="growth"
        covers="Growth covers the rota, clock-in, leave, payroll, claims, every course, the feed and chat."
        people={18}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        items={[
          [
            "Do staff need a smartphone?",
            "No. They can clock in from a web browser at work too, as long as it can share its location.",
          ],
          [
            "Do they need a company email address?",
            "No. Any email address they can open will do. They use it to sign in.",
          ],
          [
            "We open on public holidays. Can people clock in?",
            "Yes. Clock-in is off on public holidays to begin with, and you can turn it on in the settings.",
          ],
          [
            "What about people who only work weekends?",
            "Give them shifts on the days they work. The other days show as days off, not absence.",
          ],
        ]}
      />
      <Related
        items={[
          ["time", "Rotas, clock-in and leave."],
          ["learning", "Courses for the counter and the people who run it."],
          ["pay", "Payroll, bonuses and advances."],
          ["culture", "Shoutouts and chat for every branch."],
          ["hiring", "Fill the next gap on the shop floor."],
          ["app", "Clock-in, leave and payslips on their phone."],
        ]}
      />
      <Closing title="Be ready for next Saturday" />
    </>
  );
}
