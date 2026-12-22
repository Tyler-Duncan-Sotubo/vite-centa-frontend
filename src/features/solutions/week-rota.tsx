"use client";

import { useState } from "react";
import styles from "./week-rota.module.css";

type Shift = "none" | "morning" | "evening";

const NEXT: Record<Shift, Shift> = { none: "morning", morning: "evening", evening: "none" };
const NAMES: Record<Shift, string> = { none: "", morning: "Morning", evening: "Evening" };

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const PEOPLE = [
  { name: "Ngozi", job: "Kitchen" },
  { name: "Ibrahim", job: "Kitchen" },
  { name: "Funke", job: "Floor" },
  { name: "Emeka", job: "Floor" },
  { name: "Halima", job: "Front desk" },
];

const LETTERS = { m: "morning", e: "evening", "-": "none" } as const;
const START = ["mmm--e-", "eee----", "mm--m--", "--eee--", "mmmmm--"].map((week) =>
  [...week].map((letter): Shift => LETTERS[letter as keyof typeof LETTERS]),
);

/** Next week at a restaurant, with the weekend still to fill. */
export function WeekRota() {
  const [weeks, setWeeks] = useState(START);

  const change = (person: number, day: number) =>
    setWeeks(
      weeks.map((week, i) =>
        i === person ? week.map((shift, j) => (j === day ? NEXT[shift] : shift)) : week,
      ),
    );

  const on = (day: number) => weeks.filter((week) => week[day] !== "none").length;
  const empty = DAYS.filter((_, day) => on(day) === 0);
  const thin = DAYS.filter((_, day) => on(day) === 1);
  const says =
    empty.length > 0
      ? `Nobody on ${list(empty)} yet`
      : thin.length > 0
        ? `Only one person on ${list(thin)}`
        : "At least two people on every day";

  return (
    <div className="rounded-[26px] bg-white px-9 pb-9 pt-8 max-[520px]:px-4 max-[520px]:pb-6">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
        <p className="display text-[28px] tracking-[-0.03em]">Next week</p>
        <p className="copy font-semibold" aria-live="polite">
          {says}
        </p>
      </div>
      <div aria-hidden className={`${styles.row} mb-2 text-center text-[15px] text-ink-2`}>
        <span className={styles.person} />
        {DAYS.map((day) => (
          <span key={day}>{day.slice(0, 3)}</span>
        ))}
      </div>
      {PEOPLE.map(({ name, job }, i) => (
        <div key={name} role="group" aria-label={`${name}, ${job}`} className={styles.row}>
          <p className={styles.person}>
            <strong className="font-semibold">{name}</strong>{" "}
            <span className="text-[16px] text-ink-2">{job}</span>
          </p>
          {weeks[i].map((shift, day) => (
            <button
              key={DAYS[day]}
              type="button"
              aria-label={`${name} on ${DAYS[day]}: ${NAMES[shift] || "no shift"}`}
              onClick={() => change(i, day)}
              className={`${styles.shift} ${styles[shift]}`}
            >
              <span aria-hidden className={styles.full}>
                {NAMES[shift] || "Add"}
              </span>
              <span aria-hidden className={styles.short}>
                {NAMES[shift][0] ?? "+"}
              </span>
            </button>
          ))}
        </div>
      ))}
      <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[16px]">
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-4 rounded bg-amber" />
          Morning, 7am to 3pm
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-4 rounded bg-panel" />
          Evening, 3pm to 11pm
        </li>
      </ul>
    </div>
  );
}

const list = (days: string[]) =>
  days.length > 1 ? `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}` : days[0];
