/** Mirrors the backend's subscription rules. Change both together. */
export const PLANS = {
  starter: { name: "Starter", each: 800, minimum: 15_000 },
  growth: { name: "Growth", each: 1_500, minimum: 35_000 },
  pro: { name: "Pro", each: 2_500, minimum: 60_000 },
} as const;

export type PlanKey = keyof typeof PLANS;
export type Cycle = "monthly" | "yearly";

export const PLAN_KEYS = Object.keys(PLANS) as PlanKey[];
export const TRIAL_DAYS = 21;
/** A yearly bill charges ten months. */
export const YEARLY_MONTHS = 10;

export const NEEDS = [
  { id: "payroll", label: "Payroll", plan: "growth" },
  { id: "claims", label: "Claims", plan: "growth" },
  { id: "assets", label: "Assets", plan: "growth" },
  { id: "hiring", label: "Hiring", plan: "pro" },
  { id: "goals", label: "Goals and appraisals", short: "Appraisals", plan: "pro" },
  { id: "benefits", label: "Benefits", plan: "pro" },
] as const satisfies readonly { id: string; label: string; short?: string; plan: PlanKey }[];

export type NeedId = (typeof NEEDS)[number]["id"];

export const monthlyPrice = (plan: PlanKey, people: number) =>
  Math.max(PLANS[plan].each * people, PLANS[plan].minimum);

/** The cheapest plan that covers everything picked. */
export function planFor(picked: ReadonlySet<NeedId>): PlanKey {
  const plans = NEEDS.filter((need) => picked.has(need.id)).map((need) => need.plan);
  return plans.includes("pro") ? "pro" : plans.includes("growth") ? "growth" : "starter";
}

export function bill(plan: PlanKey, people: number, cycle: Cycle) {
  const { each, minimum } = PLANS[plan];
  const month = monthlyPrice(plan, people);
  return {
    each,
    subtotal: each * people,
    topUp: Math.max(0, minimum - each * people),
    minimum,
    minimumCovers: Math.floor(minimum / each),
    month,
    twelveMonths: month * 12,
    yearly: month * YEARLY_MONTHS,
    saving: month * (12 - YEARLY_MONTHS),
    total: cycle === "yearly" ? month * YEARLY_MONTHS : month,
  };
}

/** Says why the plan was picked, in the words of what the visitor asked for. */
export function planReason(picked: ReadonlySet<NeedId>) {
  const plan = planFor(picked);
  if (plan === "starter") return "Records, leave, attendance, courses, chat and the phone app.";
  const names = NEEDS.filter((need) => picked.has(need.id) && need.plan === plan).map((need, i) => {
    const name = "short" in need ? need.short : need.label;
    return i === 0 ? name : name.toLowerCase();
  });
  const list =
    names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  const singular = names.length === 1 && (names[0] === "Payroll" || names[0] === "Hiring");
  return `${list} ${singular ? "comes" : "come"} with ${PLANS[plan].name}.`;
}
