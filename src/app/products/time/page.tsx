import type { Metadata } from "next";
import Link from "next/link";
import clockIn from "@/assets/phone/clock-in.webp";
import leavePhone from "@/assets/phone/leave.webp";
import leave from "@/assets/screens/leave.webp";
import rota from "@/assets/screens/rota.webp";
import timesheet from "@/assets/screens/timesheet.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { ProductHero } from "@/components/site/product-hero";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { Crop, Handset, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { ClockInDay } from "@/features/time/clock-in-day";
import { PRODUCTS } from "@/lib/products";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Staff attendance and leave software in Nigeria",
  description:
    "Staff clock in from their phones at the places you approve. Timesheets, rotas, leave balances and public holidays look after themselves.",
  alternates: { canonical: "/products/time" },
};

const { tint, tintInk } = PRODUCTS.time;

const LEAVE_STEPS = [
  ["Zainab asks for four days in December", "She sees what she has left before she sends it."],
  [
    "Her manager checks who else is off",
    "The calendar shows leave, public holidays and any days you’ve blocked.",
  ],
  [
    "She gets the answer on her phone",
    "Her balance goes down and her timesheet shows leave, not absence.",
  ],
];

const TRUST = [
  [
    "At the right place",
    "It works at your offices, and at any other place you approve for someone. Anywhere else, it won’t go through.",
  ],
  ["Against the right shift", "Late means late for their shift, after the minutes you allow."],
  [
    "Fixed in the open",
    "Forgot to clock out? They ask for a correction and a manager approves it.",
  ],
  ["Ready for payday", "Hours, lateness and absence are there when you run payroll."],
];

export default function TimePage() {
  return (
    <>
      <ProductHero
        product="time"
        title="Know who’s in, and who’s late"
        titleWidth={720}
        text="Attendance software your staff use from their phones. They clock in, and you watch the day fill up from wherever you are."
        textWidth="36ch"
        className="pb-24"
      >
        <ClockInDay />
      </ProductHero>

      <ProductFilm product="time" />

      <Section id="attendance">
        <SectionHead
          title="That’s your timesheet, filling itself in"
          titleWidth={680}
          text="Today by department and by person, with every late arrival and absence, and nothing to type up on Friday."
        />
        <Screen
          src={timesheet}
          alt="The Timesheet page: 92% attendance today, by department and by person"
        />
      </Section>

      <Section id="rotas" bg="var(--color-mist)">
        <Split
          grow={2.1}
          title="Plan the week by dragging shifts"
          text={
            <>
              Set your shifts once, then drop people onto the days they work.{" "}
              <Link
                href={SOLUTIONS.branches.href}
                className="underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]"
              >
                Each branch has its own rota
              </Link>
              , and managers can check it on their phone.
            </>
          }
        >
          <Crop
            src={rota}
            alt="The Rota page: seven people at the Ikeja branch, with morning, afternoon and full-day shifts from Monday to Saturday"
            box={[92, 138, 1346, 802]}
          />
        </Split>
      </Section>

      <Section id="leave" bg={tint}>
        <SectionHead
          title="Leave, without the paper form"
          titleWidth={640}
          text="One request, one approval, and the balance looks after itself."
          textWidth="36ch"
          textColor={tintInk}
        />
        <div className="split items-start">
          <div className="flex-[0_1_272px]">
            <Handset src={leavePhone} alt="The Leave screen on a phone, with balances and requests" />
          </div>
          <div className="flex min-w-0 flex-[1_1_min(560px,100%)] flex-col gap-10">
            <Crop
              src={leave}
              alt="The Leave management page: three requests waiting, who is off today and what’s approved this year"
              box={[92, 145, 1346, 700]}
            />
            <ol className="ml-2">
              {LEAVE_STEPS.map(([title, text]) => (
                <li key={title} className="relative border-l-2 border-[#7b68d8] pb-[26px] pl-[30px]">
                  <span
                    aria-hidden
                    className="absolute -left-2 top-1.5 size-3.5 rounded-full bg-[#7b68d8]"
                  />
                  <strong className="text-[18px] font-semibold">{title}</strong>
                  <Text small color={tintInk} className="mt-1">
                    {text}
                  </Text>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section bg="var(--color-panel)" className="pb-0">
        <div className="split items-start">
          <div className="stack flex-[1.6_1_min(520px,100%)] gap-14 pb-28 max-[760px]:pb-6">
            <H2 width={560}>A clock-in you can believe</H2>
            <div className="flex flex-wrap gap-x-12 gap-y-10">
              {TRUST.map(([title, text]) => (
                <div key={title} className="flex-[1_1_260px]">
                  <H3>{title}</H3>
                  <Text small color="var(--color-panel-ink)" className="mt-2.5">
                    {text}
                  </Text>
                </div>
              ))}
            </div>
          </div>
          <div className="h-[600px] flex-[0_1_330px] overflow-hidden">
            <Handset src={clockIn} alt="The staff home screen, clocked in" className="w-full" />
          </div>
        </div>
      </Section>

      <Features
        title="Everything in Time"
        plan="Attendance, leave and rotas are in every plan."
        items={[
          ["Phone clock-in", "At your offices, or a place you approve."],
          ["Timesheets", "For the day, the week or the month."],
          ["Shifts and rotas", "By branch, with drag and drop."],
          ["Lateness and overtime", "Measured against each person’s shift."],
          ["Corrections", "Staff ask and managers approve."],
          ["Leave requests", "Sent, approved and counted for you."],
          ["Leave policies", "Accrual, carry-over and who can take what."],
          ["Leave calendar", "See clashes before you say yes."],
          ["Public holidays", "Nigerian holidays, and any you add."],
          ["Blocked days", "Stop leave on your busiest days."],
          ["Reserved days", "Hold leave for someone, like a team retreat."],
          ["Attendance reports", "By person, department, shift or branch."],
        ]}
      />
      <Faq
        items={[
          [
            "Can staff clock in from home?",
            "Only if you allow it. Everyone can clock in at your offices, and you can approve up to two other places for each person.",
          ],
          [
            "We have more than one branch. Does it work?",
            "Yes. Each branch has its own location, rota and shifts, and you see them all in one place.",
          ],
          [
            "When does CentaHR mark someone late?",
            "When they clock in after their shift starts plus the minutes you allow. That’s 10 minutes until you change it.",
          ],
          [
            "What if someone forgets to clock out?",
            "They ask for a correction with the right time, and their manager approves or rejects it.",
          ],
        ]}
      />
      <Related
        items={[
          ["pay", "Turn the month’s hours, leave and claims into a pay run."],
          ["app", "Clock in, ask for leave and check your team’s rota."],
        ]}
      />
      <Closing title="See who’s in tomorrow morning" />
    </>
  );
}
