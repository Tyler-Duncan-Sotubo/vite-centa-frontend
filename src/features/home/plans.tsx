"use client";

import Link from "next/link";
import { useState } from "react";
import { Rolling } from "@/components/motion/rolling";
import { TRIAL_LABEL } from "@/components/ui/cta";
import { Section } from "@/components/ui/section";
import { H2 } from "@/components/ui/type";
import { naira } from "@/lib/money";
import { PLANS, type PlanKey, monthlyPrice } from "@/lib/plans";
import { LINKS } from "@/lib/site";

const CARDS: { plan: PlanKey; includes: string[] }[] = [
  {
    plan: "starter",
    includes: [
      "Staff records and documents",
      "Leave and attendance",
      "Ready-made courses",
      "Company feed, shoutouts and chat",
      "The iPhone and Android app",
    ],
  },
  {
    plan: "growth",
    includes: ["Everything in Starter", "Payroll and remittances", "Reimbursements and assets"],
  },
  { plan: "pro", includes: ["Everything in Growth", "Hiring and performance", "Benefits"] },
];

export function Plans() {
  const [team, setTeam] = useState(25);
  return (
    <Section className="pb-24">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <H2 width={560}>Pay for the people you have</H2>
        <div className="min-w-0 flex-[0_1_480px]">
          <label htmlFor="team" className="flex justify-between text-[16px] font-semibold">
            <span>Team size</span>
            <span>{team} people</span>
          </label>
          <input
            id="team"
            type="range"
            min={5}
            max={250}
            step={5}
            value={team}
            onChange={(event) => setTeam(Number(event.target.value))}
            className="mt-1"
          />
        </div>
      </div>
      <div className="mt-10 flex flex-wrap gap-5">
        {CARDS.map(({ plan, includes }) => {
          const { name, each, minimum } = PLANS[plan];
          const dark = plan === "pro";
          return (
            <div
              key={plan}
              className={`flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-[20px] p-8 ${dark ? "bg-panel text-cream" : "bg-[#f1f6f6]"}`}
            >
              <h3 className="text-[19px] font-semibold">{name}</h3>
              <p className="display text-[36px] leading-tight tracking-[-0.03em] tabular-nums">
                <Rolling value={monthlyPrice(plan, team)} format={naira} />
              </p>
              <p className={dark ? "text-panel-ink" : "text-ink-2"}>
                a month. {naira(each)} a person, from {naira(minimum)}.
              </p>
              <ul className="mt-2 list-disc pl-5 leading-[1.8]">
                {includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-12 gap-y-5">
        <p className="max-w-[60ch] text-[17px] leading-[1.55] text-ink-2">
          Pay yearly and get two months free.{" "}
          <Link href="/pricing" className="font-semibold text-teal underline underline-offset-4">
            See what’s in each plan
          </Link>
        </p>
        <a href={LINKS.trial} className="button button-primary">
          {TRIAL_LABEL}
        </a>
      </div>
    </Section>
  );
}
