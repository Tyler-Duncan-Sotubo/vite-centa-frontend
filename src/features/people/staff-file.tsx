"use client";

import { useState } from "react";
import styles from "./staff-file.module.css";

const FILE = [
  {
    title: "Joined",
    date: "3 March 2025",
    items: [
      "Personal details and ID, added by Zainab",
      "Bank and pension details",
      "Signed contract",
      "Onboarding checklist, 6 of 6 done",
    ],
  },
  {
    title: "Confirmed",
    date: "2 June 2025",
    items: ["Probation finished", "Job status changed to Active", "Annual leave opened"],
  },
  {
    title: "Promoted",
    date: "12 January 2026",
    items: [
      "New role: Customer Care Lead",
      "Pay changed from ₦290,000 to ₦380,000",
      "New manager: Chidi Nwosu",
    ],
  },
  {
    title: "Left",
    date: "27 November 2026",
    items: [
      "Leaving checklist, 5 of 5 done",
      "Laptop and ID card returned",
      "Final pay checked",
      "Sign-in switched off",
    ],
  },
];

/** One person's file, growing as they move through the company. */
export function StaffFile() {
  const [index, setIndex] = useState(1);
  const now = FILE[index];
  const older = FILE.slice(0, index).reverse();
  return (
    <div className="split items-stretch">
      <ol className={styles.path}>
        {FILE.map((stage, i) => (
          <li key={stage.title}>
            <button
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={styles.stage}
            >
              <span aria-hidden className={`${styles.dot} ${i <= index ? styles.reached : ""}`} />
              <strong>{stage.title}</strong>
              <span>{stage.date}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="min-w-0 flex-[2_1_min(600px,100%)]">
        <div className={styles.tab}>Zainab Yusuf, EMP-005</div>
        <div className={styles.folder} aria-live="polite">
          <div className={styles.sheet}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
              <h3 className="h3">{now.title}</h3>
              <span className="text-[16px] text-ink-2">{now.date}</span>
            </div>
            <ul className="mt-[18px]">
              {now.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {older.map((stage) => (
            <div key={stage.title} className={styles.older}>
              <strong className="font-semibold">{stage.title}</strong>
              <span className="text-ink-2">{stage.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
