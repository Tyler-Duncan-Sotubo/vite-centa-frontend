"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import celebrations from "@/assets/screens/celebrations.webp";
import employees from "@/assets/screens/employees.webp";
import board from "@/assets/screens/hiring-board.webp";
import kpis from "@/assets/screens/kpis.webp";
import learn from "@/assets/screens/learn.webp";
import payroll from "@/assets/screens/payroll.webp";
import timesheet from "@/assets/screens/timesheet.webp";
import { Screen } from "@/components/ui/media";
import { Section } from "@/components/ui/section";
import { H2 } from "@/components/ui/type";
import { PRODUCTS, type ProductKey } from "@/lib/products";

type Area = {
  key: ProductKey;
  title: string;
  text: string;
  points: string[];
  link: string;
  src: StaticImageData;
  alt: string;
  /** Only Pay is dark, because the money is what most people come for. */
  dark?: boolean;
};

const AREAS: Area[] = [
  {
    key: "people",
    title: "New starters arrive ready",
    text: "Send an invite and they fill in their own details before day one.",
    points: [
      "Import your staff from a spreadsheet",
      "Onboarding and leaving checklists",
      "Org chart, documents and company assets",
    ],
    link: "See staff records",
    src: employees,
    alt: "The Employees page: staff with their roles, status and monthly pay",
  },
  {
    key: "time",
    title: "Know who’s in and who’s off",
    text: "Staff clock in at your office from their phones. Leave goes straight to their manager.",
    points: [
      "Timesheets, shifts and rotas",
      "Leave balances counted for you",
      "Public holidays and blocked days",
    ],
    link: "See attendance and leave",
    src: timesheet,
    alt: "The Timesheet page: 92% attendance today, by department and by person",
  },
  {
    key: "hiring",
    title: "From job advert to signed offer",
    text: "Follow every candidate through your own stages, and always know who’s next.",
    points: [
      "Applications from your careers page",
      "Interviews on your calendar, with scorecards",
      "Offer letters signed and sent back from one link",
    ],
    link: "See hiring",
    src: board,
    alt: "The candidate board for a store manager job, from applied to offer",
  },
  {
    key: "growth",
    title: "Reviews people don’t dread",
    text: "Targets, 1-on-1s and feedback build up through the year, so appraisals start with the facts.",
    points: [
      "Appraisals with fair, calibrated scores",
      "360° feedback and shoutouts",
      "KPIs and tasks everyone can follow",
    ],
    link: "See performance",
    src: kpis,
    alt: "The KPIs page: each person’s target, figure so far and status",
  },
  {
    key: "learning",
    title: "Training that’s ready to go",
    text: "Short courses written by Centa for Nigerian workplaces. Pick one, choose who takes it, and see who’s finished.",
    points: [
      "Customer service, safety, data protection and more",
      "Questions in every lesson",
      "Certificates when they finish",
    ],
    link: "See learning",
    src: learn,
    alt: "The Learn page: courses with how many people have them, finished them or are late",
  },
  {
    key: "culture",
    title: "A company people like working for",
    text: "Birthdays, work anniversaries and new starters get their own post on the day, and everyone can join in.",
    points: [
      "Shoutouts tied to your company values",
      "News, with comments and reactions",
      "One-to-one and group chat",
    ],
    link: "See culture and chat",
    src: celebrations,
    alt: "The Celebrations page: a birthday, a five-year work anniversary and a welcome for a new starter",
  },
  {
    key: "pay",
    title: "Payroll in four steps",
    text: "Start, review, approve, pay. Then everyone’s payslip is on their phone.",
    points: [
      "PAYE, pension, NHF, NHIS and NSITF",
      "Bank advice ready to send to your bank",
      "Salary advances and reimbursements",
    ],
    link: "See payroll",
    src: payroll,
    alt: "The Payroll overview page: next payday, this month’s payroll cost, net pay and deductions",
    dark: true,
  },
];

export function Areas() {
  const [index, setIndex] = useState(0);
  /** Which side the next one slides in from. Nothing slides until someone picks a tab. */
  const [from, setFrom] = useState<1 | -1 | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const area = AREAS[index];
  const { tile, tintInk } = PRODUCTS[area.key];

  const show = (next: number) => {
    setFrom(next >= index ? 1 : -1);
    setIndex(next);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = AREAS.length - 1;
    const to = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    show(to);
    tabs.current[to]?.focus();
  };

  return (
    <Section className="pt-[104px]">
      <H2 width={880}>Everything HR does, in one place</H2>
      <div
        role="tablist"
        aria-label="What CentaHR does"
        onKeyDown={onKeyDown}
        className="mb-5 mt-11 flex flex-wrap gap-2.5"
      >
        {AREAS.map((item, i) => (
          <button
            key={item.key}
            ref={(node) => {
              tabs.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${item.key}`}
            aria-selected={i === index}
            aria-controls={`${id}-panel`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => show(i)}
            className={`min-h-[58px] flex-[1_1_140px] rounded-xl border-[1.5px] px-[22px] text-[17px] font-semibold ${i === index ? "border-teal bg-teal text-white" : "border-[#b8c0c9] bg-white hover:border-ink"}`}
          >
            {PRODUCTS[item.key].name}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${area.key}`}
        className={`flex min-h-[570px] flex-wrap items-center gap-x-14 gap-y-9 overflow-hidden rounded-3xl p-[clamp(24px,3.4vw,48px)] transition-colors duration-500 ${area.dark ? "on-dark bg-panel text-cream" : ""}`}
        style={area.dark ? undefined : { background: tile }}
      >
        <motion.div
          key={`${area.key}-words`}
          initial={from !== null && { opacity: 0, x: 40 * from }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", duration: 0.6, bounce: 0.1 }}
          className="flex min-w-0 flex-[1_1_300px] flex-col gap-4"
        >
          <h3 className="h3 text-[clamp(25px,2.4vw,34px)] leading-[1.06] tracking-[-0.025em]">
            {area.title}
          </h3>
          <p
            className="text-[17px] leading-normal"
            style={{ color: area.dark ? "var(--color-panel-ink)" : tintInk }}
          >
            {area.text}
          </p>
          <ul className="list-disc pl-5 text-[16px] leading-[1.75]">
            {area.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link
            href={PRODUCTS[area.key].href}
            className="self-start text-[16px] font-semibold underline underline-offset-4 hover:decoration-2"
          >
            {area.link}
          </Link>
        </motion.div>
        <motion.div
          key={`${area.key}-picture`}
          initial={from !== null && { opacity: 0, x: 150 * from }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", duration: 0.8, bounce: 0.18 }}
          className="min-w-0 flex-[2_1_min(620px,100%)] overflow-hidden rounded-[14px]"
        >
          <Screen
            src={area.src}
            alt={area.alt}
            sizes="(max-width: 1060px) 88vw, 760px"
            className="w-full"
          />
        </motion.div>
      </div>
    </Section>
  );
}
