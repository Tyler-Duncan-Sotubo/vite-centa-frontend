import type { Metadata } from "next";
import approvals from "@/assets/phone/approvals.webp";
import managerHome from "@/assets/phone/manager-home.webp";
import history from "@/assets/screens/payroll-history.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Crop, Handset } from "@/components/ui/media";
import { Section, SectionHead } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { OwnerInbox } from "@/features/solutions/owner-inbox";
import { TeamCost } from "@/features/solutions/team-cost";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "HR and payroll software for small businesses",
  description:
    "Run records, leave, attendance and payroll without an HR department. Approve what needs you from your phone, and see what your team costs each month.",
  alternates: { canonical: "/solutions/business-owners" },
};

const { tint, tintInk } = SOLUTIONS.owners;

const HANDS_OFF = [
  ["Managers answer for their own people", "Leave and claims go to each person’s manager first."],
  ["Your accountant gets payroll", "And nothing else, unless you allow it."],
  ["Staff look after their own details", "They check leave and payslips without asking you."],
];

const SETUP = [
  ["Add your people", "Upload the staff list you have, or start with a few names."],
  ["Pin your office", "So staff can only clock in where they work."],
  ["Set your leave", "How many days people get, and who says yes."],
  ["Run your first payroll", "Check every figure before anyone is paid."],
];

export default function BusinessOwnersPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="Run your team without an HR department"
        titleWidth={820}
        text="HR software for small businesses that keeps the records, counts the leave and works out the pay. You answer the few things that need you."
      >
        <OwnerInbox />
      </PageHero>

      <Section>
        <div className="split">
          <div className="flex h-[520px] flex-[1.2_1_min(480px,100%)] items-start gap-7 overflow-hidden max-[520px]:h-[400px]">
            <div className="min-w-0 flex-1">
              <Handset src={managerHome} alt="The manager’s home screen" className="w-full" />
            </div>
            <div className="min-w-0 flex-1 pt-[72px]">
              <Handset
                src={approvals}
                alt="The Approvals screen, with requests to approve or reject"
                className="w-full"
              />
            </div>
          </div>
          <div className="stack flex-[1_1_min(380px,100%)] gap-[30px]">
            <H2 width={480}>You don’t have to be there</H2>
            <Text>Everything waiting for you is in one list on your phone. The rest is shared out.</Text>
            {HANDS_OFF.map(([title, text]) => (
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
          title="Know what your team costs"
          titleWidth={600}
          text="Net pay, deductions and total cost for every month, with the change since last time."
          textColor="var(--color-panel-ink)"
        />
        <Crop
          src={history}
          alt="The Payroll history page: net pay and deductions for each month from January to November"
          box={[88, 118, 1352, 502]}
        />
      </Section>

      <Section>
        <SectionHead
          title="Four steps to your first payroll"
          titleWidth={600}
          text="A checklist takes you through each part in order, so you don’t need to know HR to start."
        />
        <ol className="steps [--step:var(--color-teal)]">
          {SETUP.map(([title, text]) => (
            <li key={title} className="flex-[1_1_210px]">
              <strong className="display text-[22px] tracking-[-0.02em]">{title}</strong>
              <Text small className="mt-2">
                {text}
              </Text>
            </li>
          ))}
        </ol>
      </Section>

      <TeamCost
        title="Less than hiring someone to do it"
        plan="growth"
        covers="Growth covers records, leave, attendance, payroll, claims, courses, chat and the phone app."
        people={25}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        items={[
          [
            "Do I need an HR person to run it?",
            "No. Each part has a setup checklist, and our support team is there when you get stuck.",
          ],
          [
            "Will every request come to me?",
            "No. Requests go to each person’s manager. You get the ones from people who report to you, and anything you’ve chosen to sign off.",
          ],
          [
            "Can my accountant do the payroll?",
            "Yes. Give them the payroll role, and they see pay without seeing everything else.",
          ],
          [
            "Does CentaHR move my money?",
            "No. It works out who gets what and gives you a list for your bank. You make the payment.",
          ],
        ]}
      />
      <Related
        items={[
          ["pay", "PAYE, pension and NHF worked out for each person."],
          ["time", "See who’s in without calling the office."],
          ["people", "Every contract and record where you can find it."],
          ["culture", "Say well done to someone, even when you’re not in the building."],
          ["hiring", "Find your next person without losing them in your inbox."],
          ["app", "Approve things from wherever you are."],
        ]}
      />
      <Closing title="Get your team into one place" />
    </>
  );
}
