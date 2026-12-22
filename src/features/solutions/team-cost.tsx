"use client";

import Link from "next/link";
import { useState } from "react";
import { Section } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { naira } from "@/lib/money";
import { bill, PLANS, type PlanKey } from "@/lib/plans";

type Props = {
  title: string;
  plan: PlanKey;
  /** What the plan covers for this kind of business. */
  covers: string;
  /** How many people the slider starts on. */
  people: number;
  tint: string;
  tintInk: string;
};

/** The bill for one plan, for as many people as the visitor has. */
export function TeamCost({ title, plan, covers, people: start, tint, tintInk }: Props) {
  const [people, setPeople] = useState(start);
  const { name } = PLANS[plan];
  const { each, topUp, minimum, minimumCovers, month } = bill(plan, people, "monthly");
  return (
    <Section bg={tint}>
      <div className="split items-start">
        <div className="stack flex-[1_1_min(360px,100%)]">
          <H2 width={520}>{title}</H2>
          <Text color={tintInk} width="42ch">
            {covers}
          </Text>
          <Link href="/pricing" className="button button-outline">
            Compare plans
          </Link>
        </div>
        <div className="min-w-0 flex-[1.2_1_min(440px,100%)] rounded-[26px] bg-white p-9 max-[520px]:px-5 max-[520px]:py-7">
          <p aria-live="polite">
            <strong className="display block text-[clamp(40px,5vw,62px)] leading-none tracking-[-0.045em] tabular-nums">
              {naira(month)}
            </strong>
            <span className="mt-3 block text-[17px] text-ink-2">
              a month for {people} people on {name}
            </span>
          </p>
          <input
            type="range"
            aria-label="How many people you have"
            aria-valuetext={`${people} people`}
            min={5}
            max={150}
            value={people}
            onChange={(event) => setPeople(Number(event.target.value))}
            className="mt-5"
          />
          <Text small className="mt-3">
            {topUp > 0
              ? `${naira(minimum)} is the smallest monthly bill on ${name}. It covers up to ${minimumCovers} people.`
              : `That’s ${naira(each)} for each person. Pay for a year and two months are free.`}
          </Text>
        </div>
      </div>
    </Section>
  );
}
