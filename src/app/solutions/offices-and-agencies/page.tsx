import type { Metadata } from "next";
import board from "@/assets/screens/hiring-board.webp";
import objectives from "@/assets/screens/objectives.webp";
import oneOnOne from "@/assets/screens/one-on-one.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Crop, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { TeamCost } from "@/features/solutions/team-cost";
import { WhereToday } from "@/features/solutions/where-today";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "HR and payroll software for offices and agencies",
  description:
    "Clock-in from the office, home or a client’s, 1-on-1s that don’t get skipped, goals, hiring and payroll for office teams and agencies.",
  alternates: { canonical: "/solutions/offices-and-agencies" },
};

const { tint, tintInk } = SOLUTIONS.offices;

export default function OfficesPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="Office on Tuesday, home on Friday"
        titleWidth={780}
        text="HR software for offices and agencies. You choose where work can happen. Move Kemi around and see when her clock-in goes through."
        textWidth="36ch"
      >
        <WhereToday />
      </PageHero>

      <Section>
        <SectionHead
          title="1-on-1s that don’t get skipped"
          titleWidth={620}
          text="Each one has an agenda you both add to, and notes you can find next time."
        />
        <Screen
          src={oneOnOne}
          alt="A 1-on-1 with Amara Okafor: a shared agenda, shared notes and private notes"
        />
      </Section>

      <Section bg="var(--color-panel)">
        <Split
          grow={1.9}
          title="What this quarter is for"
          text="Set the company’s goals and let each team add its part. Tasks sit underneath, so people can see why theirs matters."
          textColor="var(--color-panel-ink)"
        >
          <Crop
            src={objectives}
            alt="The Objectives page: two company objectives, each with two team objectives and their progress"
            box={[92, 60, 1346, 690]}
          />
        </Split>
      </Section>

      <Section bg="var(--color-mint)">
        <Split
          flip
          grow={2}
          title="Hire before the next brief lands"
          text="Share a link to the job, follow every candidate on one board, and send an offer they can sign from their phone."
          textColor="#2c5040"
        >
          <Crop
            src={board}
            alt="The hiring board: candidates for Store Manager, Lekki, in Applied, Screening, Interview and Offer"
            box={[80, 56, 1360, 800]}
          />
        </Split>
      </Section>

      <TeamCost
        title="What it costs for your office"
        plan="pro"
        covers="Pro covers everything on this page: clock-in, leave, 1-on-1s, goals, hiring and payroll, with the feed and chat."
        people={30}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        items={[
          [
            "Can people work from home some days?",
            "Yes. Approve their home, and they can clock in there as well as at your offices. Each person can have up to two extra places.",
          ],
          [
            "Do we have to use clock-in at all?",
            "No. Leave, 1-on-1s, hiring and payroll all work without it.",
          ],
          [
            "Does it track hours by client?",
            "No. CentaHR records the working day, not time spent on each client or project.",
          ],
          [
            "Can we use our own appraisal questions?",
            "Yes. Choose your own questions, values and scores.",
          ],
        ]}
      />
      <Related
        items={[
          ["growth", "Goals, 1-on-1s, feedback and appraisals."],
          ["hiring", "From job advert to signed offer."],
          ["time", "Clock-in, leave and who’s away."],
          ["culture", "Keep people close on the days they’re apart."],
          ["pay", "Payroll, claims and salary advances."],
          ["learning", "Courses for managers and new starters."],
        ]}
      />
      <Closing title="Give your team one place to work from" />
    </>
  );
}
