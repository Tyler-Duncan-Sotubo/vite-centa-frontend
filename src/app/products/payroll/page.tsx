import type { Metadata } from "next";
import claims from "@/assets/phone/claims.webp";
import payslips from "@/assets/phone/payslips.webp";
import history from "@/assets/screens/payroll-history.webp";
import payroll from "@/assets/screens/payroll.webp";
import remittances from "@/assets/screens/remittances.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { ProductHero } from "@/components/site/product-hero";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { Crop, Handset, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { Paydays } from "@/features/pay/paydays";
import { PayslipBreakdown } from "@/features/pay/payslip-breakdown";

export const metadata: Metadata = {
  title: "Payroll software for Nigeria: PAYE, pension, NHF",
  description:
    "CentaHR works out PAYE, pension and NHF for each person under the Nigeria Tax Act 2025, gets the run approved and puts a payslip on every phone.",
  alternates: { canonical: "/products/payroll" },
};

/** The paydays on this page start from today, so draw it again once a day. */
export const revalidate = 86400;

const todayInLagos = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());

const EXTRAS = [
  [
    "Claims",
    "Staff photograph the receipt. Once it’s approved, you can pay it back with their salary.",
  ],
  [
    "Salary advances",
    "Agree an advance, and each repayment comes off their pay until it’s cleared.",
  ],
  [
    "Bonuses and deductions",
    "Add them for one person or a whole pay group, once or every month.",
  ],
];

export default function PayrollPage() {
  return (
    <>
      <ProductHero
        product="pay"
        title="Pay everyone right, every month"
        titleWidth={760}
        text="Payroll software for Nigerian businesses. It works out PAYE, pension and NHF, sends the run for approval and puts a payslip on every phone."
        className="pb-0"
      >
        <div id="payroll" className="max-h-[560px] overflow-hidden rounded-t-[14px]">
          <Screen
            first
            src={payroll}
            alt="The Payroll overview page: next payday, this month’s payroll cost, net pay and deductions"
          />
        </div>
      </ProductHero>

      <ProductFilm product="pay" />

      <Section bg="var(--color-panel)">
        <SectionHead
          className="mb-9"
          title="When is your next payday?"
          titleWidth={620}
          text="Choose how often you pay. If the day lands on a weekend or a public holiday, CentaHR moves it back so nobody waits."
          textWidth="44ch"
          textColor="var(--color-panel-ink)"
        />
        <Paydays today={todayInLagos()} />
      </Section>

      <Section id="tax">
        <PayslipBreakdown />
      </Section>

      <Section bg="var(--color-mist)">
        <Split
          title="What you owe, before it’s due"
          text="Every run adds up the PAYE, pension and NHF you have to send. Download the file, pay it from your bank, then mark it done."
        >
          <Crop
            src={remittances}
            alt="The Remittances page: PAYE, pension and NHF to remit by 10 December, each marked pending"
            box={[88, 70, 1352, 630]}
          />
        </Split>
      </Section>

      <Section id="claims">
        <div className="split">
          <div className="flex h-[520px] flex-[1.3_1_min(480px,100%)] items-start gap-7 overflow-hidden max-[520px]:h-[400px]">
            <div className="min-w-0 flex-1">
              <Handset
                src={claims}
                alt="The Reimbursements screen: four claims, each pending, approved, paid or rejected"
                className="w-full"
              />
            </div>
            <div className="min-w-0 flex-1 pt-[72px]">
              <Handset src={payslips} alt="The Payslips screen on a phone" className="w-full" />
            </div>
          </div>
          <div className="stack flex-[1_1_min(380px,100%)] gap-[30px]">
            <H2 width={460}>The money that isn’t salary</H2>
            {EXTRAS.map(([title, text]) => (
              <div key={title}>
                <H3>{title}</H3>
                <Text small>{text}</Text>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section bg="var(--color-mist)">
        <SectionHead
          title="See what your team costs, month by month"
          text="Net pay, deductions and total cost for every run, with the change since last time."
        />
        <Crop
          src={history}
          alt="The Payroll history page: net pay and deductions for each month from January to November"
          box={[88, 118, 1352, 502]}
        />
      </Section>

      <Features
        title="Everything in Pay"
        plan="Payroll, claims and assets are in the Growth plan. Benefits are in Pro."
        items={[
          ["Pay runs", "Check every figure before you approve it."],
          ["Approval", "Send a run to someone else to sign off."],
          ["Payslips", "On each person’s phone as soon as you pay."],
          ["PAYE, pension and NHF", "Worked out for each person, with files to download."],
          ["Bank advice", "A list for your bank of who gets what."],
          ["Pay groups", "Pay head office and the branches on different days."],
          ["Off-cycle runs", "For a payment that can’t wait for month end."],
          ["Salary advances", "With repayments taken off future pay."],
          ["Reimbursements", "Claimed on a phone and approved by a manager."],
          ["Benefits", "Set them up once and staff can join."],
          ["Assets", "Know who has which laptop, phone or car."],
          ["Payroll reports", "Cost by month, department and person."],
        ]}
      />
      <Faq
        items={[
          [
            "Does CentaHR pay my staff for me?",
            "You stay in control of the money. CentaHR works out the run and gives you a bank advice, and you pay from your own bank.",
          ],
          [
            "Is PAYE worked out under the new tax law?",
            "Yes. It uses the bands in the Nigeria Tax Act 2025, which starts with no tax on the first ₦800,000 of the year.",
          ],
          [
            "Can someone check the run before I pay?",
            "Yes. Send it for approval, and it can’t be paid until they agree.",
          ],
          [
            "What if someone joins or leaves in the middle of a month?",
            "The run marks starters and leavers, so you can check their pay before you approve it.",
          ],
        ]}
      />
      <Related
        items={[
          ["time", "See who worked, who was late and who was on leave."],
          ["app", "Payslips, claims and approvals, on iPhone and Android."],
        ]}
      />
      <Closing title="Run next month’s payroll on CentaHR" />
    </>
  );
}
