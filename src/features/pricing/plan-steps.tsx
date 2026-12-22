import Link from "next/link";
import { naira } from "@/lib/money";
import { PLANS, PLAN_KEYS, type PlanKey, monthlyPrice } from "@/lib/plans";
import { PRODUCTS } from "@/lib/products";
import styles from "./plan-steps.module.css";

type Feature = { name: string; detail: string; href?: string };

const ADDS: Record<PlanKey, { title: string; features: Feature[]; stops?: string }> = {
  starter: {
    title: "In every plan",
    features: [
      {
        name: "People",
        detail: "Staff records, onboarding and documents.",
        href: PRODUCTS.people.href,
      },
      { name: "Time", detail: "Attendance, leave and rotas.", href: PRODUCTS.time.href },
      {
        name: "Learning",
        detail: "18 ready-made courses to assign.",
        href: PRODUCTS.learning.href,
      },
      {
        name: "Culture",
        detail: "The company feed, shoutouts and chat.",
        href: PRODUCTS.culture.href,
      },
      { name: "Phone app", detail: "For everyone, on iPhone and Android.", href: PRODUCTS.app.href },
      { name: "Reports", detail: "On your people, attendance and leave." },
    ],
    stops: "Starter stops here. It’s enough if you run payroll somewhere else.",
  },
  growth: {
    title: "Growth adds",
    features: [
      { name: "Payroll", detail: "Pay runs, approvals and payslips.", href: PRODUCTS.pay.href },
      { name: "PAYE, pension and NHF", detail: "Worked out for each person." },
      { name: "Claims and salary advances", detail: "Staff ask on their phone, you approve." },
      { name: "Assets", detail: "Who has which laptop, phone or key." },
    ],
    stops: "Growth stops here. It’s enough if you aren’t hiring or running appraisals.",
  },
  pro: {
    title: "Pro adds",
    features: [
      {
        name: "Hiring",
        detail: "Job posts, candidates, interviews and offers.",
        href: PRODUCTS.hiring.href,
      },
      {
        name: "Goals and appraisals",
        detail: "With KPIs, 1-on-1s and feedback.",
        href: PRODUCTS.growth.href,
      },
      { name: "Benefits", detail: "Plans your staff can join." },
    ],
  },
};

type Props = { people: number; peopleLabel: string; fits: PlanKey };

export function PlanSteps({ people, peopleLabel, fits }: Props) {
  return (
    <div className={styles.steps}>
      {PLAN_KEYS.map((plan) => {
        const { name, each, minimum } = PLANS[plan];
        const { title, features, stops } = ADDS[plan];
        return [
          <div key="plan" className={`${styles.plan} ${styles[`${plan}Plan`]}`}>
            <p className={styles.badge}>{plan === fits && <span>Fits your answers</span>}</p>
            <h3 className="display text-[28px] leading-none tracking-[-0.03em]">{name}</h3>
            <p className={styles.price}>{naira(monthlyPrice(plan, people))}</p>
            <p className="copy-small text-ink-2">
              a month for {peopleLabel}. {naira(each)} each, from {naira(minimum)}.
            </p>
          </div>,
          <div key="adds" className={`${styles.adds} ${styles[`${plan}Adds`]}`}>
            <h4>{title}</h4>
            <ul>
              {features.map((feature) => (
                <li key={feature.name}>
                  <strong>
                    {feature.href ? (
                      <Link href={feature.href}>{feature.name}</Link>
                    ) : (
                      feature.name
                    )}
                  </strong>
                  <span>{feature.detail}</span>
                </li>
              ))}
            </ul>
          </div>,
          stops && (
            <p key="stops" className={`${styles.stops} ${styles[`${plan}Stops`]}`}>
              {stops}
            </p>
          ),
        ];
      })}
    </div>
  );
}
