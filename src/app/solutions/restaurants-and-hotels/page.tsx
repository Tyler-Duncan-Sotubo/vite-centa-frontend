import type { Metadata } from "next";
import payslips from "@/assets/phone/payslips.webp";
import teamAttendance from "@/assets/phone/team-attendance.webp";
import learn from "@/assets/screens/learn.webp";
import messages from "@/assets/screens/messages.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Crop, Handset } from "@/components/ui/media";
import { Section, Split } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { TeamCost } from "@/features/solutions/team-cost";
import { WeekRota } from "@/features/solutions/week-rota";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "HR and payroll software for restaurants and hotels",
  description:
    "One rota for the kitchen, the floor and the front desk, clock-in when people arrive, food hygiene training and payroll at the end of the month.",
  alternates: { canonical: "/solutions/restaurants-and-hotels" },
};

const { tint, tintInk } = SOLUTIONS.restaurants;

const SERVICE = [
  ["Before you open", "See who’s in, who’s late and who hasn’t turned up."],
  [
    "When someone stays late",
    "Overtime counts from the end of their shift, up to the limit you set.",
  ],
  [
    "At the end of the month",
    "Add service charge as a bonus, for one person or a whole pay group.",
  ],
];

export default function RestaurantsPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="Fill the weekend before it fills up"
        titleWidth={760}
        text="HR software for restaurants and hotels, with the kitchen, floor and front desk on one rota. Tap a day to give someone a shift."
        textWidth="34ch"
      >
        <WeekRota />
      </PageHero>

      <Section>
        <div className="split">
          <div className="stack flex-[1_1_min(380px,100%)] gap-[30px]">
            <H2 width={480}>From opening up to payday</H2>
            <Text>
              Staff clock in when they arrive, and only at the places you approve. Everything after
              that follows from it.
            </Text>
            {SERVICE.map(([title, text]) => (
              <div key={title}>
                <H3>{title}</H3>
                <Text small>{text}</Text>
              </div>
            ))}
          </div>
          <div className="flex h-[520px] flex-[1.2_1_min(480px,100%)] items-start gap-7 overflow-hidden max-[520px]:h-[400px]">
            <div className="min-w-0 flex-1">
              <Handset
                src={teamAttendance}
                alt="The team attendance screen on a phone"
                className="w-full"
              />
            </div>
            <div className="min-w-0 flex-1 pt-[72px]">
              <Handset src={payslips} alt="The Payslips screen on a phone" className="w-full" />
            </div>
          </div>
        </div>
      </Section>

      <Section bg="var(--color-blush)">
        <Split
          flip
          grow={1.9}
          title="Food Hygiene, done before they start"
          text="Give the kitchen Food Hygiene and the front desk Customer Service: Difficult Situations. New starters can get theirs on day one, and you can see who’s finished."
          textColor="#6b3038"
        >
          <Crop
            src={learn}
            alt="The Learn page for HR: the course library, with how many people have finished each one"
            box={[80, 56, 1360, 846]}
          />
        </Split>
      </Section>

      <Section bg="var(--color-panel)">
        <Split
          grow={2}
          title="The kitchen and the floor, in one chat"
          text="Swap news about tonight without swapping phone numbers. When someone leaves, they’re out of the chat too."
          textColor="var(--color-panel-ink)"
        >
          <Crop
            src={messages}
            alt="The Messages page: a group chat planning the end of year party"
            box={[80, 56, 1360, 846]}
          />
        </Split>
      </Section>

      <TeamCost
        title="What it costs for your team"
        plan="growth"
        covers="Growth covers the rota, clock-in, leave, payroll, claims, every course, the feed and chat."
        people={35}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        open={2}
        items={[
          [
            "Can it handle night shifts?",
            "Not past midnight yet. A shift has to start and finish on the same day, so mornings, afternoons and evenings work, and overnight shifts don’t.",
          ],
          [
            "We open on public holidays. Can people clock in?",
            "Yes. Clock-in is off on public holidays to begin with, and you can turn it on in the settings.",
          ],
          [
            "Do staff need a smartphone?",
            "No. They can clock in from a web browser at work too, as long as it can share its location.",
          ],
          [
            "Can we pay some staff weekly?",
            "Yes. Put them in their own pay group with its own payday.",
          ],
        ]}
      />
      <Related
        items={[
          ["time", "Rotas, clock-in and leave."],
          ["learning", "Food hygiene, safety and customer service."],
          ["pay", "Payroll, bonuses and advances."],
          ["hiring", "Fill the next gap in the kitchen."],
          ["culture", "Chat and shoutouts for the kitchen and the floor."],
          ["app", "Clock-in, leave and payslips on their phone."],
        ]}
      />
      <Closing title="Sort out next week’s rota" />
    </>
  );
}
