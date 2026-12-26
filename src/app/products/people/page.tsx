import type { Metadata } from "next";
import employees from "@/assets/screens/employees.webp";
import onboarding from "@/assets/screens/onboarding.webp";
import orgChart from "@/assets/screens/org-chart.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { TryAndDemo } from "@/components/ui/cta";
import { Crop, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { H1, H2, Text } from "@/components/ui/type";
import { ColumnMatch } from "@/features/people/column-match";
import { StaffFile } from "@/features/people/staff-file";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Employee records and onboarding software",
  description:
    "Keep contracts, pay, leave and job history in one file for each person. Upload the staff list you have and let new starters fill in their own details.",
  alternates: { canonical: "/products/people" },
};

const { tint, tintInk } = PRODUCTS.people;

export default function PeoplePage() {
  return (
    <>
      <section
        className="section hero overflow-hidden pb-[104px]"
        style={{ background: tint }}
      >
        <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-14">
          <div className="stack flex-[1_1_min(420px,100%)] gap-[30px]">
            <H1 width={560}>One file for each person</H1>
            <Text color={tintInk} width="40ch">
              Employee records that keep contracts, pay, leave and history together. New starters
              fill in their own details before day one.
            </Text>
            <TryAndDemo />
          </div>
          <div className="enter min-w-0 flex-[1.25_1_min(520px,100%)]">
            <div className="w-[960px]">
              <Screen
                first
                src={employees}
                sizes="960px"
                alt="The Employees page: staff with their roles, status and monthly pay"
              />
            </div>
          </div>
        </div>
      </section>

      <ProductFilm product="people" />

      <Section id="records">
        <SectionHead
          title="Follow Zainab’s file"
          titleWidth={560}
          text="From her first day to her last, nothing lives in someone’s inbox."
          textWidth="36ch"
        />
        <StaffFile />
      </Section>

      <Section id="onboarding" bg="var(--color-mist)">
        <Split
          flip
          title="New starters arrive ready"
          text="Send an invite. They add their own bank details, ID and emergency contact, and you see who’s finished and who’s stuck."
        >
          <Crop
            src={onboarding}
            alt="The Recent Onboardings page: six new starters and how far each has got"
            box={[92, 150, 1346, 745]}
          />
        </Split>
      </Section>

      <Section bg={tint}>
        <div className="split">
          <div className="stack flex-[1_1_min(380px,100%)]">
            <H2 width={520}>Bring the staff list you already have</H2>
            <Text color={tintInk}>
              Upload your own spreadsheet as it is. CentaHR matches your columns to its own and you
              correct any it gets wrong.
            </Text>
            <Text color={tintInk}>
              No list? Add someone with a name, an email and a start date. The rest can wait.
            </Text>
          </div>
          <div className="min-w-0 flex-[1.3_1_min(500px,100%)]">
            <ColumnMatch />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead
          title="See who reports to whom"
          text="The org chart draws itself from each person’s manager, and points out anyone whose manager has left."
        />
        <Screen
          src={orgChart}
          alt="The Org chart page: 15 people in 7 departments, from the managing director down"
        />
      </Section>

      <Features
        title="Everything in People"
        plan="Staff records and documents are in every plan."
        items={[
          ["Staff records", "Personal, job, pay, bank and family details."],
          ["Job history", "Every change of role, pay and manager."],
          ["Invites", "Staff fill in their own details."],
          ["Spreadsheet upload", "Use the list you already have."],
          ["Missing details", "See what’s left before you can run payroll."],
          ["Onboarding checklists", "Different ones for different jobs."],
          ["Leaving checklists", "Tasks, notes and items to hand back."],
          ["Sign-in for leavers", "Switched off when they go."],
          ["Departments and teams", "With offices and job roles."],
          ["Org chart", "As a chart or a list."],
          ["Documents", "Policies and forms everyone can find."],
          ["Permissions", "Decide who can see and change what."],
        ]}
      />
      <Faq
        items={[
          [
            "How long does it take to set up?",
            "Upload your spreadsheet and your people are in. You can fill in missing details later, or let staff do it.",
          ],
          [
            "Who can see a person’s pay?",
            "Only people you’ve given permission to. Staff see their own.",
          ],
          [
            "What happens to a file when someone leaves?",
            "It stays, with its history. The person can no longer sign in.",
          ],
          [
            "Can staff change their own details?",
            "Yes, from their own account, so you don’t have to type up forms.",
          ],
        ]}
      />
      <Related
        items={[
          ["hiring", "Find the next person before you need a file for them."],
          ["learning", "Give every new starter a course in their first week."],
        ]}
      />
      <Closing title="Put every file in one place" />
    </>
  );
}
