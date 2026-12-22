import type { Metadata } from "next";
import employees from "@/assets/screens/employees.webp";
import feed from "@/assets/screens/feed.webp";
import oneOnOne from "@/assets/screens/one-on-one.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Crop, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { HandOver } from "@/features/solutions/hand-over";
import { TeamCost } from "@/features/solutions/team-cost";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "HR management software for HR managers",
  description:
    "Stop chasing managers, counting leave and emailing payslips. CentaHR does the repeat work and keeps the records, so HR has time for people.",
  alternates: { canonical: "/solutions/hr-managers" },
};

const { tint, tintInk } = SOLUTIONS.hr;

const REPORTS = [
  ["People", "Headcount, starters, leavers and turnover."],
  ["Attendance", "Who was in, late or absent, by person, department and shift."],
  ["Leave", "What’s been taken and what’s left."],
  ["Payroll", "Cost by department, and what changed since last month."],
  ["Learning", "Everyone on every course."],
  ["Culture", "Who’s being thanked, and who isn’t."],
];

export default function HrManagersPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="Hand over the chasing"
        titleWidth={620}
        text="HR software that does the repeat work. It’s the last week of the month, so tap a job and see where it goes."
        textWidth="36ch"
      >
        <HandOver />
      </PageHero>

      <Section>
        <SectionHead
          title="Every answer is on someone’s file"
          titleWidth={680}
          text="Contract, pay, leave, manager and every change along the way. Search a name and it’s there."
        />
        <Screen
          src={employees}
          alt="The Employees page: staff with their roles, status and monthly pay"
        />
      </Section>

      <Section bg="var(--color-panel)">
        <div className="split items-start">
          <div className="stack flex-[1_1_min(340px,100%)]">
            <H2 width={460}>The numbers your MD asks for</H2>
            <Text color="var(--color-panel-ink)">
              Every report is on one page. Star the ones you use most, and download any of them.
            </Text>
          </div>
          <div className="grid min-w-0 flex-[1.8_1_min(520px,100%)] grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-12 gap-y-9">
            {REPORTS.map(([title, text]) => (
              <div key={title}>
                <H3>{title}</H3>
                <Text small color="var(--color-panel-ink)" className="mt-2">
                  {text}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <Split
          grow={1.9}
          title="A policy only works if people read it"
          text="Post it on the feed, next to the shoutouts and birthdays staff already come back for. Then you’re not the only one talking."
        >
          <Crop
            src={feed}
            alt="The company feed: an announcement with reactions, a shoutout and a welcome for a new starter"
            box={[80, 56, 1360, 800]}
          />
        </Split>
      </Section>

      <Section bg="var(--color-mist)">
        <Split
          flip
          grow={1.9}
          title="Appraisals managers can finish"
          text="Goals, 1-on-1 notes and feedback build up through the year, so nobody starts from an empty form."
        >
          <Crop
            src={oneOnOne}
            alt="A 1-on-1 with Amara Okafor: a shared agenda, shared notes and private notes"
            box={[80, 56, 1360, 800]}
          />
        </Split>
      </Section>

      <TeamCost
        title="The whole of HR, for each person"
        plan="pro"
        covers="Pro covers everything here, plus hiring, appraisals and benefits."
        people={40}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        items={[
          [
            "Can I decide who sees salaries?",
            "Yes. Only people you give permission to can see pay. Staff see their own.",
          ],
          [
            "What if a manager is on leave when a request comes in?",
            "It goes to their stand-in if they have one. If they don’t, it moves up straight away.",
          ],
          [
            "Can HR read staff chats?",
            "No. You only see a message if someone in the chat reports it, and then only that message.",
          ],
          [
            "What happens to the leave people have left this year?",
            "Send our support team your current balances before staff start asking for leave, and we’ll help you load them.",
          ],
        ]}
      />
      <Related
        items={[
          ["people", "Records, onboarding, leavers and the org chart."],
          ["time", "Attendance, leave and rotas."],
          ["growth", "Goals, 1-on-1s and appraisals."],
          ["learning", "Courses that are already written."],
          ["culture", "A feed and chat that staff come back to."],
          ["hiring", "Candidates, interviews and offers on one board."],
        ]}
      />
      <Closing title="Take back the last week of the month" />
    </>
  );
}
