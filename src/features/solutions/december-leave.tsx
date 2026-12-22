"use client";

import { useState } from "react";

/** Monday to Sunday. December 2026 starts on a Tuesday. */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const BLANK_DAYS = 1;
const LENGTH = 31;
/** Christmas Day and Boxing Day. */
const HOLIDAYS = new Set([25, 26]);
/** The days Zainab asks for. */
const FROM = 17;
const TO = 21;

/** A shop's December. Block a day and leave requests that include it are refused. */
export function DecemberLeave() {
  const [blocked, setBlocked] = useState<ReadonlySet<number>>(new Set([19, 23, 24, 31]));

  const toggle = (day: number) => {
    const next = new Set(blocked);
    if (!next.delete(day)) next.add(day);
    setBlocked(next);
  };

  const clash = [...blocked].filter((day) => day >= FROM && day <= TO).sort((a, b) => a - b)[0];

  return (
    <div className="split items-stretch gap-y-6">
      <div className="min-w-0 flex-[1.5_1_min(480px,100%)] rounded-[26px] bg-white p-8 max-[520px]:p-4">
        <p className="display text-[28px] tracking-[-0.03em]">December 2026</p>
        <div
          aria-hidden
          className="mt-4 grid grid-cols-7 gap-2 text-center text-[15px] text-ink-2 max-[520px]:gap-1"
        >
          {DAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-2 max-[520px]:gap-1">
          {Array.from({ length: BLANK_DAYS }, (_, i) => (
            <span key={`blank-${i}`} />
          ))}
          {Array.from({ length: LENGTH }, (_, i) => i + 1).map((day) => {
            const on = blocked.has(day);
            const asked = day >= FROM && day <= TO;
            const look = on
              ? "bg-ink text-white"
              : HOLIDAYS.has(day)
                ? "bg-mint"
                : asked
                  ? "bg-lilac"
                  : "bg-mist";
            return (
              <button
                key={day}
                type="button"
                aria-pressed={on}
                aria-label={`${on ? "Unblock" : "Block"} ${day} December`}
                onClick={() => toggle(day)}
                className={`h-[52px] rounded-[10px] text-[17px] font-semibold tabular-nums max-[520px]:h-11 ${look}`}
              >
                {day}
              </button>
            );
          })}
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[16px]">
          {[
            ["bg-ink", "Blocked"],
            ["bg-lilac", "Zainab’s request"],
            ["bg-mint", "Public holiday"],
          ].map(([look, label]) => (
            <li key={label} className="flex items-center gap-2">
              <span aria-hidden className={`size-4 rounded ${look}`} />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-live="polite"
        className="stack min-w-0 flex-[1_1_min(300px,100%)] justify-center rounded-[26px] bg-panel p-9 text-cream max-[520px]:px-6"
      >
        <p className="text-[17px] text-panel-ink">
          Zainab asks for {FROM} to {TO} December
        </p>
        <p className="h3 text-[30px]">
          {clash ? `Cannot request leave on blocked day: ${clash} December` : "Sent to her manager"}
        </p>
        <p className="copy text-panel-ink">
          {clash
            ? "She finds out straight away, so nobody has to say no in the busiest week."
            : "Nothing is blocked on those days, so her manager decides."}
        </p>
      </div>
    </div>
  );
}
