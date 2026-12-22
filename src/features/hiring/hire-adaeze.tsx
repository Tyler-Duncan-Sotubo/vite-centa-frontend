"use client";

import { useState } from "react";
import { H3, Text } from "@/components/ui/type";
import styles from "./hire-adaeze.module.css";

const COLUMNS = [
  {
    name: "Applied",
    others: [
      ["Grace Effiong", "Applied today"],
      ["Musa Danjuma", "Applied yesterday"],
    ],
  },
  { name: "Screening", others: [["Mariam Lawal", "Call on Thursday"]] },
  { name: "Interview", others: [["Kunle Ojo", "Scored 3.8 of 5"]] },
  { name: "Offer", others: [] },
];

const STEPS = [
  {
    column: 0,
    note: "Applied today",
    you: "Read her CV and answers. CentaHR has already scored how well they fit the job.",
    she: "A short form with only the questions you chose.",
    next: "Move to Screening",
  },
  {
    column: 1,
    note: "Call on Tuesday, 1pm",
    you: "Call her for ten minutes and leave a note for the next person.",
    she: "A message from you with the day and time.",
    next: "Move to Interview",
  },
  {
    column: 2,
    note: "Scored 4.6 of 5",
    you: "Two of you meet her and fill in the same scorecard.",
    she: "A message from you with the time, the place or the video link.",
    next: "Make an offer",
  },
  {
    column: 3,
    note: "Offer sent",
    you: "Check the pay and start date, then send the letter.",
    she: "An offer letter she can read and sign on her phone.",
    next: "She signs",
  },
  {
    column: 3,
    note: "Offer signed",
    you: "She’s hired. Invite her to fill in her own staff file.",
    she: "Her signed letter, and a start date to look forward to.",
    next: "Start again",
  },
];

export function HireAdaeze() {
  const [index, setIndex] = useState(1);
  const step = STEPS[index];
  return (
    <>
      <div className={styles.board}>
        {COLUMNS.map((column, i) => (
          <div key={column.name} className={styles.column}>
            <p>{column.name}</p>
            {step.column === i && (
              <div className={`${styles.card} ${styles.adaeze}`}>
                <strong>Adaeze Umeh</strong>
                <span>{step.note}</span>
              </div>
            )}
            {column.others.map(([name, note]) => (
              <div key={name} className={styles.card}>
                <strong>{name}</strong>
                <span>{note}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="split mt-9 items-start gap-x-14 gap-y-7">
        <div aria-live="polite" className="flex flex-[2_1_min(640px,100%)] flex-wrap gap-x-14 gap-y-7">
          <div className="min-h-[126px] flex-[1_1_280px]">
            <H3>What you do</H3>
            <Text className="mt-2">{step.you}</Text>
          </div>
          <div className="min-h-[126px] flex-[1_1_280px]">
            <H3>What Adaeze sees</H3>
            <Text className="mt-2">{step.she}</Text>
          </div>
        </div>
        <button
          type="button"
          className="button button-primary mt-1.5 min-w-[236px]"
          onClick={() => setIndex((now) => (now + 1) % STEPS.length)}
        >
          {step.next}
        </button>
      </div>
    </>
  );
}
