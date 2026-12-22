"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { type Frequency, nextPaydays } from "@/lib/paydays";
import styles from "./paydays.module.css";

const OPTIONS = [
  { value: "monthly", label: "Every month" },
  { value: "twice", label: "Twice a month" },
  { value: "fortnight", label: "Every two weeks" },
  { value: "weekly", label: "Every week" },
] as const;

/** `today` comes from the server, so both sides draw the same dates. */
export function Paydays({ today }: { today: string }) {
  const [often, setOften] = useState<Frequency>("monthly");
  return (
    <>
      <Segmented
        dark
        label="How often you pay"
        options={OPTIONS}
        value={often}
        onChange={setOften}
      />
      <ol className={styles.leaves}>
        {nextPaydays(today, often).map((payday) => (
          <li key={payday.key} className={payday.movedFrom ? styles.moved : undefined}>
            <div className={styles.leaf}>
              <span className={styles.month}>{payday.month}</span>
              <strong className={styles.date}>{payday.day}</strong>
              <span className={styles.weekday}>{payday.weekday}</span>
            </div>
            <p className={styles.note}>
              {payday.movedFrom && `Moved back from ${payday.movedFrom}`}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
