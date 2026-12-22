export type Frequency = "monthly" | "twice" | "fortnight" | "weekly";

export type Payday = {
  key: string;
  month: string;
  day: string;
  weekday: string;
  /** Why the date moved, when it did. */
  movedFrom?: string;
};

const utc = (year: number, month: number, day: number) => new Date(Date.UTC(year, month, day));
const iso = (date: Date) => date.toISOString().slice(0, 10);
const addDays = (date: Date, days: number) => new Date(date.getTime() + days * 86_400_000);
const say = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-GB", { timeZone: "UTC", ...options });

/** Easter Sunday in the Gregorian calendar (Meeus, Jones and Butcher). */
export function easter(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  return utc(year, month, ((h + l - 7 * m + 114) % 31) + 1);
}

/** Nigerian public holidays with dates known in advance. Eid dates are declared each year. */
export function holidayName(date: Date): string | undefined {
  const year = date.getUTCFullYear();
  const sunday = easter(year);
  const names: Record<string, string> = {
    [`${year}-01-01`]: "New Year’s Day",
    [iso(addDays(sunday, -2))]: "Good Friday",
    [iso(addDays(sunday, 1))]: "Easter Monday",
    [`${year}-05-01`]: "Workers’ Day",
    [`${year}-06-12`]: "Democracy Day",
    [`${year}-10-01`]: "Independence Day",
    [`${year}-12-25`]: "Christmas Day",
    [`${year}-12-26`]: "Boxing Day",
  };
  return names[iso(date)];
}

const isWeekend = (date: Date) => date.getUTCDay() % 6 === 0;

/** Moves a payday back until it lands on a working day, the way a CentaHR pay run does. */
export function settle(due: Date): { date: Date; movedFrom?: string } {
  let date = due;
  let holiday: string | undefined;
  while (isWeekend(date) || holidayName(date)) {
    holiday ??= holidayName(date);
    date = addDays(date, -1);
  }
  if (date === due) return { date };
  return { date, movedFrom: holiday ?? say(due, { weekday: "long", day: "numeric" }) };
}

function* dueDates(from: Date, frequency: Frequency): Generator<Date> {
  const year = from.getUTCFullYear();
  const month = from.getUTCMonth();
  if (frequency === "monthly") {
    for (let i = 1; ; i++) yield utc(year, month + i, 0);
  }
  if (frequency === "twice") {
    for (let i = 0; ; i++) yield utc(year, month + Math.floor(i / 2), i % 2 ? 15 : 1);
  }
  // Weekly and two-weekly pay goes out on a Friday.
  const friday = addDays(from, (5 - from.getUTCDay() + 7) % 7);
  for (let i = 0; ; i++) yield addDays(friday, i * (frequency === "weekly" ? 7 : 14));
}

/** The next paydays on or after `today` (YYYY-MM-DD). */
export function nextPaydays(today: string, frequency: Frequency, count = 6): Payday[] {
  const from = new Date(`${today}T00:00:00Z`);
  const paydays: Payday[] = [];
  for (const due of dueDates(from, frequency)) {
    const { date, movedFrom } = settle(due);
    if (date < from) continue;
    paydays.push({
      key: iso(due),
      month: say(date, { month: "long" }),
      day: say(date, { day: "numeric" }),
      weekday: say(date, { weekday: "long" }),
      movedFrom,
    });
    if (paydays.length === count) break;
  }
  return paydays;
}
