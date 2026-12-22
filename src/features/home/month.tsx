"use client";

import { useState } from "react";
import { H2 } from "@/components/ui/type";
import { type Day, DAYS, KINDS, WORK } from "./month-days";
import styles from "./month.module.css";

const MONTH = "November 2026";
/** 1 November 2026 is a Sunday. */
const LETTERS = ["S", "M", "T", "W", "T", "F", "S"];
const DATES = Array.from({ length: 30 }, (_, i) => i + 1);
const FIRST = 1; // open on Monday 9

function Leaf({ day }: { day: Day }) {
  return (
    <>
      <div className={styles.monthName}>{MONTH}</div>
      <div className={styles.date}>
        <div className={styles.number}>{day.date}</div>
        <div className={styles.weekday}>{day.weekday}</div>
      </div>
    </>
  );
}

export function Month() {
  const [index, setIndex] = useState(FIRST);
  const [torn, setTorn] = useState<number | null>(null);
  const day = DAYS[index];
  const last = index === DAYS.length - 1;
  const next = DAYS[last ? 0 : index + 1];

  const open = (to: number) => {
    if (to === index) return;
    setTorn(index);
    setIndex(to);
  };

  return (
    <section
      className={`section ${styles.section}`}
      style={{ backgroundColor: day.background, paddingTop: 104, paddingBottom: 96 }}
    >
      <div className="wrap">
        <div className="head">
          <H2 width={680}>Everything that happens in a month of HR</H2>
          <p className="max-w-[34ch] text-[18px] leading-[1.55]">
            Tear through November. Every page is a day you’d normally spend chasing someone.
          </p>
        </div>

        <div className={styles.day}>
          <div className={styles.pad}>
            <div aria-hidden className={styles.under} />
            <div aria-hidden className={styles.under} />
            <div className={styles.leaf}>
              <Leaf day={day} />
              <button
                type="button"
                className={styles.tear}
                onClick={() => open(last ? 0 : index + 1)}
              >
                {last ? "Start the month again" : `Tear off to ${next.weekday} ${next.date}`}
              </button>
            </div>
            {torn !== null && (
              <div key={`${torn}-${index}`} aria-hidden className={`${styles.leaf} ${styles.torn}`}>
                <Leaf day={DAYS[torn]} />
              </div>
            )}
          </div>
          <div className={styles.words} aria-live="polite">
            <div key={day.date} className={styles.arrive}>
              <h3 className="h3 mb-[26px] text-[clamp(26px,2.6vw,38px)] leading-[1.04] tracking-[-0.03em]">
                {day.title}
              </h3>
              <dl>
                <div>
                  <dt>You</dt>
                  <dd>{day.you}</dd>
                </div>
                <div>
                  <dt>CentaHR</dt>
                  <dd>{day.centa}</dd>
                </div>
              </dl>
            </div>
          </div>
          <div key={day.date} className={`${styles.art} ${styles.arrive}`}>
            {day.art}
          </div>
        </div>

        <div className={styles.strip}>
          <div role="group" aria-label="Pick a day in November" tabIndex={0} className="overflow-x-auto">
            <div className={styles.days}>
              {DATES.map((date) => {
                const letter = LETTERS[(date - 1) % 7];
                const to = DAYS.findIndex((item) => item.date === date);
                const kinds = WORK[date] ?? [];
                const inside = (
                  <>
                    <span className={styles.bars}>
                      {kinds.map((kind) => (
                        <span
                          key={kind}
                          className={kind === "payday" ? styles.payday : ""}
                          style={{ background: KINDS[kind].color }}
                        />
                      ))}
                    </span>
                    <span className={styles.cellDate}>{date}</span>
                    <span className={styles.cellDay}>{letter}</span>
                  </>
                );
                return to >= 0 ? (
                  <button
                    key={date}
                    type="button"
                    aria-label={`${DAYS[to].weekday} ${date} November`}
                    aria-pressed={to === index}
                    onClick={() => open(to)}
                    className={styles.cell}
                  >
                    {inside}
                  </button>
                ) : (
                  <div
                    key={date}
                    className={`${styles.cell} ${letter === "S" ? styles.weekend : ""}`}
                  >
                    {inside}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-2 pt-4 text-[15px] text-ink-2">
            {Object.values(KINDS).map(({ label, color }) => (
              <span key={label} className="inline-flex items-center gap-2">
                <span aria-hidden className="size-3.5 rounded" style={{ background: color }} />
                {label}
              </span>
            ))}
            <span className="ml-auto">Names and figures are examples.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
