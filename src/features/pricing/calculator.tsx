"use client";

import Link from "next/link";
import { useState } from "react";
import { TRIAL_LABEL } from "@/components/ui/cta";
import { Section, SectionHead } from "@/components/ui/section";
import { Segmented } from "@/components/ui/segmented";
import { H1, Text } from "@/components/ui/type";
import { naira } from "@/lib/money";
import {
  type Cycle,
  NEEDS,
  type NeedId,
  PLANS,
  TRIAL_DAYS,
  YEARLY_MONTHS,
  bill,
  planFor,
  planReason,
} from "@/lib/plans";
import { LINKS } from "@/lib/site";
import styles from "./calculator.module.css";
import { PlanSteps } from "./plan-steps";

const MOST_PEOPLE = 250;

const CYCLES = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly, two months free" },
] as const;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const Sign = ({ d }: { d: string }) => (
  <svg aria-hidden width="20" height="20" viewBox="0 0 20 20">
    <path d={d} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

/** Two questions, one bill, and the plans and yearly saving redrawn from the same answers. */
export function PricingCalculator() {
  const [people, setPeople] = useState(25);
  const [needs, setNeeds] = useState<ReadonlySet<NeedId>>(new Set<NeedId>(["payroll"]));
  const [cycle, setCycle] = useState<Cycle>("monthly");

  const plan = planFor(needs);
  const cost = bill(plan, people, cycle);
  const yearly = cycle === "yearly";
  const peopleLabel = people === 1 ? "1 person" : `${people} people`;

  const changePeople = (value: number) =>
    setPeople(Math.min(MOST_PEOPLE, Math.max(1, Math.round(value))));
  const toggleNeed = (id: NeedId) =>
    setNeeds((now) => {
      const next = new Set(now);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <>
      <Section bg="var(--color-panel)" className="hero pb-[104px]">
        <div className={styles.ask}>
          <div className={styles.questions}>
            <H1 width={620}>What will CentaHR cost you?</H1>
            <div className={styles.question}>
              <label htmlFor="people" className={styles.label}>
                How many people work for you?
              </label>
              <div className={styles.stepper}>
                <button
                  type="button"
                  aria-label="One person fewer"
                  onClick={() => changePeople(people - 1)}
                >
                  <Sign d="M3 10h14" />
                </button>
                <output htmlFor="people">{people}</output>
                <button
                  type="button"
                  aria-label="One person more"
                  onClick={() => changePeople(people + 1)}
                >
                  <Sign d="M3 10h14M10 3v14" />
                </button>
                <input
                  id="people"
                  type="range"
                  min={1}
                  max={MOST_PEOPLE}
                  value={people}
                  onChange={(event) => changePeople(Number(event.target.value))}
                />
              </div>
            </div>
            <div role="group" aria-labelledby="needs" className={styles.question}>
              <p id="needs" className={styles.label}>
                What else do you need?
              </p>
              <Text small color="var(--color-panel-ink)" width="50ch">
                Staff records, leave, attendance, courses, chat and the phone app are in every plan.
              </Text>
              <div className="mt-1.5 flex flex-wrap gap-2.5">
                {NEEDS.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={needs.has(id)}
                    onClick={() => toggleNeed(id)}
                    className={styles.need}
                  >
                    <svg aria-hidden width="16" height="13" viewBox="0 0 16 13">
                      <path
                        d="M1.5 7l4.5 4.5L14.5 1.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.question}>
              <p className={styles.label}>How do you want to pay?</p>
              <Segmented
                dark
                label="How do you want to pay?"
                options={CYCLES}
                value={cycle}
                onChange={setCycle}
                className="self-start"
              />
            </div>
          </div>

          <div className={styles.bill}>
            <p className="text-[16px] text-ink-2">Your plan</p>
            <p className="display mt-1 text-[38px] leading-none tracking-[-0.035em]">
              {PLANS[plan].name}
            </p>
            <Text small className="mt-3 min-h-[53px]">
              {planReason(needs)}
            </Text>
            <dl className={styles.lines}>
              <div>
                <dt>
                  {peopleLabel} at {naira(cost.each)}
                </dt>
                <dd>{naira(cost.subtotal)}</dd>
              </div>
              {cost.topUp > 0 && (
                <div>
                  <dt>
                    Up to the minimum
                    <small>
                      {naira(cost.minimum)} covers up to {cost.minimumCovers} people
                    </small>
                  </dt>
                  <dd>+{naira(cost.topUp)}</dd>
                </div>
              )}
              {yearly && (
                <>
                  <div>
                    <dt>Twelve months</dt>
                    <dd>{naira(cost.twelveMonths)}</dd>
                  </div>
                  <div className="font-semibold text-teal">
                    <dt>Two months free</dt>
                    <dd>−{naira(cost.saving)}</dd>
                  </div>
                </>
              )}
            </dl>
            <div className={styles.total} aria-live="polite">
              <span>{yearly ? "For the year" : "Each month"}</span>
              <strong>{naira(cost.total)}</strong>
            </div>
            <Text small width="none" className="mt-2 text-right">
              {yearly
                ? `The same as ${naira(cost.yearly / 12)} a month`
                : `Or ${naira(cost.yearly)} for the whole year`}
            </Text>
            <a href={LINKS.trial} className="button button-primary mt-[22px] w-full">
              {TRIAL_LABEL}
            </a>
            <p className="mt-3.5 text-center text-ink-2">
              Nothing to pay for {TRIAL_DAYS} days, and no card.
            </p>
          </div>
        </div>
      </Section>

      <Section id="plans">
        <SectionHead
          title="Each plan is the last one, plus more"
          titleWidth={640}
          text="So you only move up when you need what’s on the next step. The prices follow the team size you chose."
          textWidth="42ch"
        />
        <PlanSteps people={people} peopleLabel={peopleLabel} fits={plan} />
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-12 gap-y-5 border-t border-line pt-9">
          <div>
            <h3 className="h3">Enterprise</h3>
            <Text className="mt-1.5" width="none">
              Everything in Pro, at a price we agree with you. For larger companies.
            </Text>
          </div>
          <Link href="/contact" className="button button-outline">
            Talk to us
          </Link>
        </div>
      </Section>

      <Section bg="var(--color-butter)">
        <SectionHead
          className="mb-11"
          title="Pay for ten months, use twelve"
          titleWidth={620}
          text={`${peopleLabel} on ${PLANS[plan].name} comes to ${naira(cost.yearly)} for the year, instead of ${naira(cost.twelveMonths)}. You keep ${naira(cost.saving)}.`}
          textWidth="36ch"
          textColor="#4b3a10"
        />
        <ul className={styles.months}>
          {MONTHS.map((month, i) => {
            const free = i >= YEARLY_MONTHS;
            return (
              <li key={month} className={free ? styles.free : undefined}>
                <span>{month}</span>
                <strong>{free ? "Free" : naira(cost.month)}</strong>
              </li>
            );
          })}
        </ul>
        <Text className="mt-8" color="#4b3a10" width="62ch">
          You can also pay every three or six months. That costs the same as paying monthly.
        </Text>
      </Section>
    </>
  );
}
