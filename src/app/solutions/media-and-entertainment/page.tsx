import type { Metadata } from "next";
import claims from "@/assets/phone/claims.webp";
import clockIn from "@/assets/phone/clock-in.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { StoryVideo } from "@/components/site/story-video";
import { Handset } from "@/components/ui/media";
import { Section, SectionHead } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { KitList } from "@/features/solutions/kit-list";
import { TeamCost } from "@/features/solutions/team-cost";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "HR and payroll software for media companies",
  description:
    "Records, claims, kit and pay for crews who are never all in one room. Hear how Naka Entertainment runs on Centa.",
  alternates: { canonical: "/solutions/media-and-entertainment" },
};

const { tint, tintInk } = SOLUTIONS.media;

const ON_SHOOTS = [
  [
    "Claim it on the spot",
    "Fuel, food, a last-minute cable. They photograph the receipt and it’s on its way to be approved.",
  ],
  [
    "Clock in on location",
    "Approve the studio, plus up to two other places for each person.",
  ],
  [
    "Get paid back with salary",
    "Once a claim is approved, it can go into the next pay run.",
  ],
];

const CREW_PAY = [
  ["Different paydays", "Weekly, every two weeks, twice a month or monthly."],
  ["Different deductions", "Choose which of PAYE, pension and NHF apply to each pay group."],
  ["Payments that can’t wait", "Pay someone between runs with an off-cycle payment."],
];

export default function MediaPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="For crews who are never in one room"
        titleWidth={760}
        text="HR software for media and entertainment companies. Naka Entertainment runs on Centa, and here’s its founder and CEO, Odinaka Onu."
        textWidth="36ch"
      >
        <StoryVideo first className="w-full" />
      </PageHero>

      <Section>
        <SectionHead
          title="Who has the camera?"
          titleWidth={560}
          text="Give kit to a person and it stays against their name until it’s back. Pick something to see its tag."
          textWidth="40ch"
        />
        <KitList />
      </Section>

      <Section bg="var(--color-mist)">
        <div className="split">
          <div className="flex h-[520px] flex-[1.2_1_min(480px,100%)] items-start gap-7 overflow-hidden max-[520px]:h-[400px]">
            <div className="min-w-0 flex-1">
              <Handset
                src={claims}
                alt="The Reimbursements screen: four claims, each pending, approved, paid or rejected"
                className="w-full"
              />
            </div>
            <div className="min-w-0 flex-1 pt-[72px]">
              <Handset src={clockIn} alt="The staff home screen, clocked in" className="w-full" />
            </div>
          </div>
          <div className="stack flex-[1_1_min(380px,100%)] gap-[30px]">
            <H2 width={460}>The office goes on the shoot</H2>
            {ON_SHOOTS.map(([title, text]) => (
              <div key={title}>
                <H3>{title}</H3>
                <Text small>{text}</Text>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section bg="var(--color-panel)">
        <SectionHead
          title="Not everyone is paid the same way"
          titleWidth={640}
          text="Put the office, the crew and the talent in their own pay groups."
          textColor="var(--color-panel-ink)"
        />
        <div className="flex flex-wrap gap-x-14 gap-y-10">
          {CREW_PAY.map(([title, text]) => (
            <div key={title} className="flex-[1_1_280px]">
              <H3>{title}</H3>
              <Text small color="var(--color-panel-ink)" className="mt-2.5">
                {text}
              </Text>
            </div>
          ))}
        </div>
      </Section>

      <TeamCost
        title="What it costs for your crew"
        plan="growth"
        covers="Growth covers records, clock-in, leave, payroll, claims, kit, courses, the feed and chat."
        people={20}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        items={[
          [
            "We pay some people without pension. Can it do that?",
            "Yes. Put them in their own pay group and choose what applies. Your accountant can tell you which deductions you owe.",
          ],
          [
            "Can freelancers use the app?",
            "Yes, once you add them as staff. They count towards your bill like everyone else.",
          ],
          [
            "What happens to kit when someone leaves?",
            "Returning it is on their leaving checklist, so nobody forgets to ask.",
          ],
          [
            "Can people report broken or lost kit?",
            "Yes. They report it from their own account, and can add a photo.",
          ],
        ]}
      />
      <Related
        items={[
          ["pay", "Payroll, claims, advances and kit."],
          ["app", "Everything the crew needs, on iPhone and Android."],
          ["culture", "News, shoutouts and chat between shoots."],
          ["people", "Contracts and records for everyone you work with."],
          ["time", "Clock-in at the studio, leave and who’s away."],
          ["hiring", "Find your next editor or producer."],
        ]}
      />
      <Closing title="Put the whole crew in one place" />
    </>
  );
}
