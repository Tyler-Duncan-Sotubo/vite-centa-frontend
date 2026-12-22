import type { Metadata } from "next";
import messages from "@/assets/screens/messages.webp";
import rota from "@/assets/screens/rota.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Crop } from "@/components/ui/media";
import { Section, Split } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { TeamCost } from "@/features/solutions/team-cost";
import { WhoseScreen } from "@/features/solutions/whose-screen";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "HR software for companies with several branches",
  description:
    "Each branch gets its own location, shifts and rota. Managers look after their own people, and you see everyone in one place.",
  alternates: { canonical: "/solutions/more-than-one-branch" },
};

const { tint, tintInk } = SOLUTIONS.branches;

const TOGETHER = [
  [
    "One set of rules",
    "Leave, lateness and approvals work the same way in every branch, so nobody feels hard done by.",
  ],
  [
    "Covering somewhere else",
    "Staff can clock in at any of your offices, so helping out at another branch isn’t marked as absence.",
  ],
  [
    "Pay on different days",
    "Put head office and the branches in their own pay groups, each with its own payday.",
  ],
  [
    "News for one branch, or all",
    "Post to everyone, or only to the branch it’s about.",
  ],
];

export default function BranchesPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="Know every branch without calling it"
        titleWidth={820}
        text="HR software for companies with more than one branch. Managers look after their own people, and you see everyone. Pick a person to see the morning as they do."
      >
        <WhoseScreen />
      </PageHero>

      <Section>
        <Split
          grow={2.1}
          title="A rota for each branch"
          text="Every branch has its own location, shifts and week. Managers plan for their own people, and you can open any of them."
        >
          <Crop
            src={rota}
            alt="The Rota page: seven people at the Ikeja branch, with morning, afternoon and full-day shifts from Monday to Saturday"
            box={[92, 138, 1346, 802]}
          />
        </Split>
      </Section>

      <Section bg="var(--color-panel)">
        <H2 width={620}>Different places, same company</H2>
        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-x-20 gap-y-11">
          {TOGETHER.map(([title, text]) => (
            <div key={title}>
              <H3>{title}</H3>
              <Text small color="var(--color-panel-ink)" className="mt-2.5">
                {text}
              </Text>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Split
          flip
          grow={1.9}
          title="Let Abuja meet Lagos"
          text="People who never share a room can still share a chat, welcome a new face and thank each other on the feed."
        >
          <Crop
            src={messages}
            alt="The Messages page: a group chat planning the end of year party"
            box={[80, 56, 1360, 846]}
          />
        </Split>
      </Section>

      <TeamCost
        title="Pay for people, not branches"
        plan="growth"
        covers="Add as many branches as you like. Growth covers records, leave, attendance, rotas, payroll, claims, courses and chat."
        people={45}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        items={[
          [
            "Can a branch manager see the other branches?",
            "Not unless you allow it. Managers see the people who report to them.",
          ],
          [
            "Can someone work at two branches?",
            "Yes. They can clock in at either. Their shifts come from the branch they belong to, one shift a day.",
          ],
          [
            "Can we compare branches?",
            "Yes. The shift report shows who was planned and who turned up, for each branch.",
          ],
          [
            "Do we pay for each branch?",
            "No. You pay for each person, however many places they work in.",
          ],
        ]}
      />
      <Related
        items={[
          ["time", "Clock-in, rotas and leave for every branch."],
          ["culture", "One feed and one chat, wherever people work."],
          ["pay", "Head office and the branches, each on their own payday."],
          ["people", "One staff list for every branch."],
          ["learning", "The same training wherever people work."],
          ["app", "Managers check on their team from their phone."],
        ]}
      />
      <Closing title="Bring your branches together" />
    </>
  );
}
