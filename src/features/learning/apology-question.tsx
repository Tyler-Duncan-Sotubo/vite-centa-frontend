"use client";

import { useState } from "react";

const HINT = "Look for “if”, “but” and “my colleague”. Try another one.";

const ANSWERS = [
  {
    text: "“Please forgive us. My colleague gave the driver the wrong time.”",
    verdict: "That blames someone else.",
    why: HINT,
  },
  {
    text: "“I said two, and it came at five. You’ll have your money back today.”",
    verdict: "That’s the one.",
    why: "It says what went wrong, and what’s being done. The others doubt, excuse and blame.",
    right: true,
  },
  {
    text: "“We’re so sorry if this upset you. Traffic was really bad today.”",
    verdict: "That doubts them, then makes an excuse.",
    why: HINT,
  },
];

/** A real question from the Customer Service course. */
export function ApologyQuestion() {
  const [picked, setPicked] = useState<number | null>(null);
  const answer = picked === null ? null : ANSWERS[picked];
  return (
    <div className="min-w-0 flex-[1.15_1_min(500px,100%)] rounded-[26px] bg-white px-9 pb-8 pt-9 max-[520px]:px-5 max-[520px]:pt-7">
      <h2 className="display text-[28px] leading-[1.1] tracking-[-0.025em]">
        A delivery came three hours late. Which apology is best?
      </h2>
      <div role="group" aria-label="Choose an answer" className="mt-[26px] flex flex-col gap-2.5">
        {ANSWERS.map(({ text, right }, i) => {
          const look =
            i !== picked
              ? "border-[#b8c0c9] hover:border-ink"
              : right
                ? "border-[#166443] bg-mint"
                : "border-[#b3392c] bg-[#ffe6e2]";
          return (
            <button
              key={text}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className={`min-h-[60px] rounded-[14px] border-2 px-[18px] py-3.5 text-left text-[17px] leading-[1.4] ${look}`}
            >
              {text}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="copy min-h-[112px] pt-[22px]">
        <strong>{answer?.verdict ?? "Go on, choose one."}</strong>{" "}
        {answer?.why ?? "This is a real question from one of our courses."}
      </p>
    </div>
  );
}
