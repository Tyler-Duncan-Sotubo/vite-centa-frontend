"use client";

import { useState } from "react";
import styles from "./clock-in-day.module.css";

const OPENS = 7 * 60;
const CLOSES = 18 * 60;
/** Nine o'clock, plus the ten minutes CentaHR allows until you change it. */
const LATE_AFTER = 9 * 60 + 10;

const HOURS = ["7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm"];

/** Minutes past midnight. No times means the person is on leave. */
const STAFF: { name: string; in?: number; out?: number }[] = [
  { name: "Amara", in: 478, out: 1022 },
  { name: "Tunde" },
  { name: "Kemi", in: 491, out: 1040 },
  { name: "Ibrahim", in: 564, out: 1060 },
  { name: "Zainab", in: 482, out: 1025 },
  { name: "Chidi", in: 469, out: 1075 },
  { name: "Halima", in: 485, out: 1030 },
  { name: "Emeka", in: 460, out: 1005 },
  { name: "Funke", in: 552, out: 1051 },
  { name: "David", in: 499, out: 1023 },
  { name: "Yemi", in: 488, out: 1065 },
  { name: "Ngozi", in: 475, out: 1070 },
];

const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

type State = "leave" | "waiting" | "in" | "late" | "home";

function at(person: (typeof STAFF)[number], now: number): { state: State; says: string } {
  if (!person.in || !person.out) return { state: "leave", says: "On leave" };
  if (now < person.in) return { state: "waiting", says: now > LATE_AFTER ? "Late" : "Not in yet" };
  if (now >= person.out) return { state: "home", says: `Left at ${clock(person.out)}` };
  return person.in > LATE_AFTER
    ? { state: "late", says: `Late, ${clock(person.in)}` }
    : { state: "in", says: `In at ${clock(person.in)}` };
}

export function ClockInDay() {
  const [now, setNow] = useState(9 * 60 + 15);
  const staff = STAFF.map((person) => ({ name: person.name, ...at(person, now) }));
  const count = (state: State) => staff.filter((person) => person.state === state).length;
  const late = count("late");
  const tally = [
    `${count("in") + late} in`,
    late && `${late} of them late`,
    count("waiting") && `${count("waiting")} not in yet`,
    count("home") && `${count("home")} gone home`,
    `${count("leave")} on leave`,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="rounded-[26px] bg-white px-9 pb-9 pt-[34px] max-[520px]:px-5 max-[520px]:pb-6">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
          <strong className="display min-w-[214px] text-[62px] leading-none tracking-[-0.045em] tabular-nums">
            {clock(now)}
          </strong>
          <span className="text-[17px] text-ink-2">on a Monday</span>
        </div>
        <p className="copy font-semibold" aria-live="polite">
          {tally}
        </p>
      </div>
      <input
        type="range"
        aria-label="Time of day"
        aria-valuetext={clock(now)}
        min={OPENS}
        max={CLOSES}
        step={5}
        value={now}
        onChange={(event) => setNow(Number(event.target.value))}
        className="mt-[18px]"
      />
      <div aria-hidden className={styles.hours}>
        {HOURS.map((hour) => (
          <span key={hour}>{hour}</span>
        ))}
      </div>
      <ul className={styles.staff}>
        {staff.map((person) => (
          <li key={person.name} className={styles[person.state]}>
            <strong>{person.name}</strong>
            <span>{person.says}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
