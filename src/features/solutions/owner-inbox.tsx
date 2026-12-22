"use client";

import { useState } from "react";

type Answer = "yes" | "no";

const WAITING: { title: string; detail: string; ask: string; yes: string; no: string }[] = [
  {
    title: "November payroll is ready",
    detail: "24 people. The run shows what changed since October.",
    ask: "payroll",
    yes: "Approved. It’s ready to pay from your bank.",
    no: "Sent back to be checked.",
  },
  {
    title: "Zainab wants four days off in December",
    detail: "She has nine days left, and nobody else in her team is away.",
    ask: "Zainab’s leave",
    yes: "Approved. She has five days left, and her timesheet will show leave.",
    no: "Turned down. She gets the answer on her phone.",
  },
  {
    title: "Tunde paid ₦18,500 for a delivery",
    detail: "His photo of the receipt is attached.",
    ask: "Tunde’s claim",
    yes: "Approved. It can go in with his salary.",
    no: "Turned down. He gets the answer on his phone.",
  },
  {
    title: "Kemi forgot to clock out on Tuesday",
    detail: "She says she left at 17:20.",
    ask: "Kemi’s correction",
    yes: "Approved. Tuesday now ends at 17:20.",
    no: "Turned down. Tuesday stays as it was.",
  },
];

/** The owner's whole morning of HR, for the visitor to clear. */
export function OwnerInbox() {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const left = WAITING.length - Object.keys(answers).length;
  return (
    <div className="rounded-[26px] bg-white px-9 pb-4 pt-8 max-[520px]:px-5">
      <div className="flex min-h-[46px] flex-wrap items-center justify-between gap-x-10 gap-y-2">
        <p className="display text-[28px] tracking-[-0.03em]" aria-live="polite">
          {left > 0
            ? `${left} ${left === 1 ? "thing needs" : "things need"} you this morning`
            : "That’s everything. Back to the business."}
        </p>
        {left < WAITING.length && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="min-h-11 font-semibold underline underline-offset-4"
          >
            Start again
          </button>
        )}
      </div>
      <ul className="mt-5">
        {WAITING.map((item, i) => {
          const answer = answers[i];
          return (
            <li
              key={item.title}
              className="flex min-h-[104px] flex-wrap items-center justify-between gap-x-10 gap-y-3.5 border-t border-line-2 py-5"
            >
              <div className="min-w-0 flex-[1_1_min(340px,100%)]">
                <strong className="text-[18px] font-semibold">{item.title}</strong>
                <p className="mt-1 text-[16px] text-ink-2">{answer ? item[answer] : item.detail}</p>
              </div>
              {answer ? (
                <span
                  className={`rounded-[30px] px-5 py-2.5 text-[16px] font-semibold ${answer === "yes" ? "bg-[#cfeadb]" : "bg-[#eef1f3]"}`}
                >
                  {answer === "yes" ? "Approved" : "Turned down"}
                </span>
              ) : (
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    aria-label={`Approve ${item.ask}`}
                    onClick={() => setAnswers({ ...answers, [i]: "yes" })}
                    className="button button-primary button-small"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    aria-label={`Turn down ${item.ask}`}
                    onClick={() => setAnswers({ ...answers, [i]: "no" })}
                    className="button button-outline button-small"
                  >
                    Turn down
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
