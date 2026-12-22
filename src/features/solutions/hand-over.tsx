"use client";

import { useState } from "react";

const JOBS: { job: string; now: string }[] = [
  {
    job: "Chase three managers about leave requests",
    now: "Managers get reminders, and a request moves up if they still don’t answer.",
  },
  {
    job: "Add up who was late this month",
    now: "It’s in the attendance report, by person and by department.",
  },
  {
    job: "Work out PAYE, pension and NHF",
    now: "Worked out for each person in the pay run.",
  },
  { job: "Email everyone their payslip", now: "It’s on their phone as soon as you’ve paid." },
  {
    job: "Update the leave spreadsheet",
    now: "The balance changes when the request is approved.",
  },
  {
    job: "Ask two new starters for their bank details",
    now: "They fill in their own, and you see who’s stuck.",
  },
  {
    job: "Find out who hasn’t done the safety course",
    now: "It’s on the course page, with a button to remind them.",
  },
];

const YOURS = ["Sit down with Halima, who’s been quiet lately", "Help Tunde with his first appraisal"];

/** An HR manager's to-do list. Tap a job and CentaHR takes it. */
export function HandOver() {
  const [handed, setHanded] = useState<ReadonlySet<number>>(new Set([0]));
  const left = JOBS.length - handed.size + YOURS.length;
  const all = handed.size === JOBS.length;

  const toggle = (i: number) => {
    const next = new Set(handed);
    if (!next.delete(i)) next.add(i);
    setHanded(next);
  };

  return (
    <div className="rounded-[26px] bg-white px-9 pb-7 pt-8 max-[520px]:px-5">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <p className="display text-[28px] tracking-[-0.03em]" aria-live="polite">
          {all ? "Two left, and they’re the ones that matter" : `${left} jobs on your list`}
        </p>
        <button
          type="button"
          onClick={() => setHanded(new Set(all ? [] : JOBS.map((_, i) => i)))}
          className="button button-outline button-small"
        >
          {all ? "Take them back" : "Hand them all over"}
        </button>
      </div>
      <ul className="mt-5">
        {JOBS.map(({ job, now }, i) => {
          const done = handed.has(i);
          return (
            <li key={job} className="border-t border-line-2">
              <button
                type="button"
                aria-pressed={done}
                onClick={() => toggle(i)}
                className="flex min-h-[60px] w-full items-start gap-4 py-4 text-left"
              >
                <span
                  aria-hidden
                  className={`mt-0.5 grid size-6 flex-none place-items-center rounded-full border-2 ${done ? "border-teal bg-teal" : "border-[#8b96a0]"}`}
                >
                  {done && (
                    <svg width="12" height="10" viewBox="0 0 12 10">
                      <path d="M1 5l3.5 3.5L11 1.5" fill="none" stroke="#ffffff" strokeWidth="2" />
                    </svg>
                  )}
                </span>
                <span className="min-w-0">
                  <span
                    className={`block text-[18px] font-semibold ${done ? "text-ink-2 line-through decoration-[1.5px]" : ""}`}
                  >
                    {job}
                  </span>
                  {done && <span className="mt-1 block text-[16px]">{now}</span>}
                </span>
              </button>
            </li>
          );
        })}
        {YOURS.map((job) => (
          <li key={job} className="border-t border-line-2 py-4 pl-10 text-[18px] font-semibold">
            <span className={all ? "rounded-md bg-amber px-2 py-1 -ml-2" : ""}>{job}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
