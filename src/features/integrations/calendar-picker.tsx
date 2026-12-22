"use client";

import { useState } from "react";
import { ToolWindow } from "./windows";

const CALENDARS = {
  out: { name: "Who’s out", color: "#d9d0ff" },
  holidays: { name: "Public holidays", color: "#ffc3b8" },
  shifts: { name: "My shifts", color: "#bfe3cd" },
} as const;

type Key = keyof typeof CALENDARS;
const KEYS = Object.keys(CALENDARS) as Key[];

/** The week Good Friday falls in, in 2027. */
const DAYS: { day: string; date: string; events: [Key, string][] }[] = [
  { day: "Mon", date: "22 March", events: [["shifts", "Morning, 08:00 to 16:00"], ["out", "Musa Danjuma – out"]] },
  { day: "Tue", date: "23 March", events: [["shifts", "Morning, 08:00 to 16:00"]] },
  { day: "Wed", date: "24 March", events: [["shifts", "Late, 12:00 to 20:00"], ["out", "Zainab Yusuf – out"]] },
  { day: "Thu", date: "25 March", events: [["shifts", "Late, 12:00 to 20:00"], ["out", "Zainab Yusuf – out"]] },
  { day: "Fri", date: "26 March", events: [["holidays", "Good Friday"]] },
];

/** Switch the three calendars on and off, the way people add them to their own. */
export function CalendarPicker() {
  const [on, setOn] = useState<ReadonlySet<Key>>(new Set(KEYS));
  const flip = (key: Key) => {
    const next = new Set(on);
    if (!next.delete(key)) next.add(key);
    setOn(next);
  };
  return (
    <ToolWindow tool="links" name="Kemi’s calendar">
      <div
        role="group"
        aria-label="Calendars to show"
        className="flex flex-wrap gap-2 border-b border-line-2 px-5 py-4"
      >
        {KEYS.map((key) => {
          const { name, color } = CALENDARS[key];
          const shown = on.has(key);
          return (
            <button
              key={key}
              type="button"
              aria-pressed={shown}
              onClick={() => flip(key)}
              className={`flex min-h-11 items-center gap-2.5 rounded-[30px] border-[1.5px] px-4 text-[16px] font-semibold ${shown ? "border-ink" : "border-line text-ink-2"}`}
            >
              <span
                aria-hidden
                className="size-4 rounded-[5px] border-[1.5px]"
                style={{ background: shown ? color : "transparent", borderColor: shown ? "#14212b" : "#8a96a1" }}
              />
              {name}
            </button>
          );
        })}
      </div>
      <ul aria-live="polite" className="pb-2">
        {DAYS.map(({ day, date, events }) => (
          <li
            key={day}
            className="flex min-h-[62px] items-center gap-4 border-t border-line-2 px-5 py-3 first:border-t-0"
          >
            <span className="w-[74px] shrink-0 text-[15px] leading-tight text-ink-2">
              <strong className="display block text-[18px] text-ink">{day}</strong>
              {date}
            </span>
            <span className="flex min-w-0 flex-wrap gap-2">
              {events
                .filter(([key]) => on.has(key))
                .map(([key, title]) => (
                  <span
                    key={title}
                    className="rounded-[7px] px-3 py-1.5 text-[15px] font-semibold leading-tight"
                    style={{ background: CALENDARS[key].color }}
                  >
                    {title}
                  </span>
                ))}
            </span>
          </li>
        ))}
      </ul>
    </ToolWindow>
  );
}
