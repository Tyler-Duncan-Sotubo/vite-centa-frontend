"use client";

import { useState } from "react";
import { Rolling } from "@/components/motion/rolling";
import { Section } from "@/components/ui/section";
import { H2 } from "@/components/ui/type";
import { naira } from "@/lib/money";
import { payslip } from "@/lib/payroll";

const MOST = 99_999_999;

export function Salary() {
  const [gross, setGross] = useState(500_000);
  const slip = payslip(gross);
  const change = (value: string) =>
    setGross(Math.min(MOST, Number(value.replace(/\D/g, "")) || 0));

  const lines = [
    ["PAYE", slip.paye],
    ["Pension, 8%", slip.pension],
    ["National Housing Fund, 2.5%", slip.nhf],
  ] as const;

  return (
    <Section id="salary" bg="var(--color-butter)" className="py-[104px] max-[760px]:py-[72px]">
      <div className="flex flex-wrap items-center justify-between gap-x-[72px] gap-y-12">
        <div className="stack flex-[1_1_min(420px,100%)]">
          <H2 width={520}>What will they take home?</H2>
          <p className="max-w-[40ch] text-[18px] leading-[1.55]">
            Type a salary and see the payslip. PAYE, pension and NHF are worked out the way CentaHR
            does it on every pay run.
          </p>
        </div>
        <div className="min-w-0 max-w-[560px] flex-[1_1_min(440px,100%)] rounded-md bg-white px-[clamp(20px,3vw,40px)] pb-9 pt-8">
          <label htmlFor="gross" className="block font-semibold">
            Try a monthly gross salary
          </label>
          <div className="display mt-1.5 flex items-baseline gap-1.5 border-b-2 border-teal text-[33px]">
            <span aria-hidden>₦</span>
            <input
              id="gross"
              inputMode="numeric"
              autoComplete="off"
              value={gross ? gross.toLocaleString("en-NG") : ""}
              onChange={(event) => change(event.target.value)}
              className="w-full min-w-0 bg-transparent py-1"
            />
          </div>
          <input
            type="range"
            aria-label="Monthly gross salary"
            aria-valuetext={naira(gross)}
            min={70_000}
            max={3_000_000}
            step={10_000}
            value={gross}
            onChange={(event) => change(event.target.value)}
            className="mt-1"
          />
          <dl className="mt-2">
            {lines.map(([label, amount]) => (
              <div key={label} className="flex justify-between gap-4 border-t border-line-2 py-[11px]">
                <dt>{label}</dt>
                <dd className="font-semibold tabular-nums">{naira(amount)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t-2 border-ink pt-[18px]">
            <span className="text-[16px] font-semibold">Net pay</span>
            <output
              htmlFor="gross"
              className="display text-[36px] tracking-[-0.03em] text-teal tabular-nums"
            >
              <Rolling value={slip.net} format={naira} />
            </output>
          </div>
          <p className="mt-3.5 text-[14px] leading-[1.45] text-ink-2">
            2025 Tax Act bands and CentaHR’s standard salary structure: basic 50%, housing 25%,
            transport 10%. No rent relief included.
          </p>
        </div>
      </div>
    </Section>
  );
}
