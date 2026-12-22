import type { Metadata } from "next";
import employees from "@/assets/screens/employees.webp";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Screen } from "@/components/ui/media";
import { Section, SectionHead } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { ColumnMatch } from "@/features/people/column-match";
import { TeamCost } from "@/features/solutions/team-cost";
import { Workbook } from "@/features/solutions/workbook";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Move HR and payroll off Excel spreadsheets",
  description:
    "Upload the staff list you already have and CentaHR takes over leave, attendance, payroll and claims. No tidying up first.",
  alternates: { canonical: "/solutions/moving-off-spreadsheets" },
};

const { tint, tintInk } = SOLUTIONS.spreadsheets;

const MOVE = [
  ["Upload your list", "An Excel or CSV file, with one person on each row."],
  ["Check the columns", "CentaHR matches yours to its own. Correct any it gets wrong."],
  ["Fill the gaps", "You see what’s missing for each person. Staff can add their own."],
  ["Run payroll once in both", "Compare the two, then let the old file go."],
];

export default function SpreadsheetsPage() {
  return (
    <>
      <PageHero
        tint={tint}
        tintInk={tintInk}
        title="Your spreadsheet did its best"
        titleWidth={700}
        text="It just wasn’t made for HR and payroll. Open each sheet to see what takes its place."
        textWidth="36ch"
      >
        <Workbook />
      </PageHero>

      <Section>
        <SectionHead
          title="Move in four steps"
          titleWidth={520}
          text="Keep the old file open while you do it. Nothing you upload changes it."
        />
        <ol className="steps [--step:#2f8f61]">
          {MOVE.map(([title, text]) => (
            <li key={title} className="flex-[1_1_210px]">
              <strong className="display text-[22px] tracking-[-0.02em]">{title}</strong>
              <Text small className="mt-2">
                {text}
              </Text>
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="var(--color-peach)">
        <div className="split">
          <div className="stack flex-[1_1_min(380px,100%)]">
            <H2 width={480}>Don’t tidy it up first</H2>
            <Text color="#5a3a28">
              Your headings can stay as they are. If a row has a problem, you’re told which one and
              why, and you can fix it before it goes in.
            </Text>
            <Text color="#5a3a28">
              A name, an email and a start date are enough to add someone. The rest can follow.
            </Text>
          </div>
          <div className="min-w-0 flex-[1.3_1_min(500px,100%)]">
            <ColumnMatch />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead
          title="Then everyone looks at the same thing"
          titleWidth={680}
          text="No version seven, no file on one person’s laptop, and nobody sees pay unless you let them."
        />
        <Screen
          src={employees}
          alt="The Employees page: staff with their roles, status and monthly pay"
        />
      </Section>

      <TeamCost
        title="Start small, add payroll later"
        plan="starter"
        covers="Starter covers records, leave, attendance, courses, chat and the phone app. Payroll and claims come with Growth."
        people={25}
        tint={tint}
        tintInk={tintInk}
      />
      <Faq
        items={[
          [
            "Which files can I upload?",
            "Excel (.xlsx) and CSV. Put one person on each row, with your own headings.",
          ],
          [
            "What if half the details are missing?",
            "Upload it anyway. CentaHR lists what’s missing for each person, and what you need before you can pay them.",
          ],
          [
            "Can I bring over the leave people have left?",
            "Yes. Send our support team your current balances before staff start asking for leave, and we’ll help you load them.",
          ],
          [
            "Can I still get a spreadsheet out?",
            "Yes. You can download your reports whenever you need them.",
          ],
        ]}
      />
      <Related
        items={[
          ["people", "The staff list, with a history behind every name."],
          ["pay", "The payroll file, without the formulas."],
          ["time", "Leave and attendance that count themselves."],
          ["hiring", "Candidates on a board, not in rows."],
          ["growth", "Goals and appraisals without a form to chase."],
          ["app", "Staff look things up without asking you."],
        ]}
      />
      <Closing title="Close the file for good" />
    </>
  );
}
