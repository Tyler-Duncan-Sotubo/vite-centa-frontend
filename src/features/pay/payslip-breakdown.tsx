import Link from "next/link";
import { H2, Text } from "@/components/ui/type";
import { naira } from "@/lib/money";
import { payslip } from "@/lib/payroll";
import { LINKS } from "@/lib/site";

const GROSS = 500_000;
const slip = payslip(GROSS);

const LINES = [
  ["Gross pay", naira(slip.gross)],
  [`Pension, 8% of ${naira(GROSS * 0.85)}`, `−${naira(slip.pension)}`],
  [`NHF, 2.5% of ${naira(GROSS * 0.5)}`, `−${naira(slip.nhf)}`],
  ["PAYE", `−${naira(slip.paye)}`],
];

/** Widths follow how much of the year's income falls in each step. */
const STEPS = [
  { grow: 145, rate: "0%", income: "First ₦800,000", tax: "No tax", look: "bg-ice" },
  { grow: 399, rate: "15%", income: "Next ₦2,200,000", tax: "₦330,000", look: "bg-[#7fbcc3]" },
  {
    grow: 456,
    rate: "18%",
    income: "Last ₦2,517,000",
    tax: "₦453,060",
    look: "bg-teal text-white",
  },
];

export function PayslipBreakdown() {
  return (
    <div className="split items-start">
      <div className="max-w-[420px] flex-[1_1_min(340px,100%)] rounded-md border border-line bg-white px-7 pb-[22px] pt-7 text-[17px]">
        <p className="display mb-[18px] text-[21px] tracking-[-0.02em]">Payslip, one month</p>
        {LINES.map(([label, amount]) => (
          <div key={label} className="flex justify-between gap-5 border-t border-line-2 py-[13px]">
            <span>{label}</span>
            <span className="tabular-nums">{amount}</span>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-5 border-t-2 border-ink pt-4 font-semibold">
          <span>Take home</span>
          <span className="display text-[31px] tracking-[-0.03em]">{naira(slip.net)}</span>
        </div>
      </div>
      <div className="stack flex-[2_1_min(560px,100%)] gap-[26px]">
        <H2 width={600}>How ₦500,000 becomes ₦394,495</H2>
        <Text>
          Pension and NHF come off first. What’s left is ₦5,517,000 for the year, and PAYE is charged
          on it in steps under the Nigeria Tax Act 2025.
        </Text>
        <ol
          aria-label="Yearly PAYE on ₦5,517,000"
          className="mt-1.5 flex w-full gap-[3px] max-[560px]:flex-col max-[560px]:gap-4"
        >
          {STEPS.map((step) => (
            <li key={step.rate} className="min-w-[104px] basis-0" style={{ flexGrow: step.grow }}>
              <div
                className={`flex h-[148px] flex-col justify-between px-3 py-4 max-[560px]:h-auto max-[560px]:gap-2 ${step.look}`}
              >
                <strong className="display text-[33px] leading-none tracking-[-0.03em]">
                  {step.rate}
                </strong>
                <span className="text-[16px] leading-[1.3]">{step.income}</span>
              </div>
              <p className="mt-2.5 text-[16px]">{step.tax}</p>
            </li>
          ))}
        </ol>
        <p className="copy max-w-[54ch]">
          That’s ₦783,060 a year, or <strong>₦65,255 a month</strong>. CentaHR does this for everyone
          on the run and shows it on their payslip.
        </p>
        <Link href={LINKS.calculator} className="button button-outline">
          Try it with your own salary
        </Link>
      </div>
    </div>
  );
}
