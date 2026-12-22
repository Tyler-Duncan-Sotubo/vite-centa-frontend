"use client";

import { useState } from "react";

type Kit = { name: string; serial: string } & (
  | { state: "With someone"; holder: string; since: string }
  | { state: "On the shelf" | "Reported damaged"; note: string }
);

const KIT: Kit[] = [
  { name: "Camera A", serial: "CAM-0417", state: "With someone", holder: "Dayo", since: "Monday 2 November" },
  { name: "Camera B", serial: "CAM-0418", state: "On the shelf", note: "Free for the next shoot." },
  { name: "Drone", serial: "DRN-0102", state: "With someone", holder: "Sade", since: "Friday 13 November" },
  {
    name: "Wireless mics",
    serial: "AUD-0233",
    state: "Reported damaged",
    note: "Musa sent the report, with a photo.",
  },
  { name: "Lighting kit", serial: "LGT-0051", state: "On the shelf", note: "Free for the next shoot." },
  { name: "Edit laptop", serial: "LAP-0929", state: "With someone", holder: "Ifeoma", since: "Tuesday 6 October" },
];

const DOT: Record<Kit["state"], string> = {
  "With someone": "bg-[#7b68d8]",
  "On the shelf": "bg-[#2f8f61]",
  "Reported damaged": "bg-[#c9601a]",
};

/** Pick something from the kit room and read its tag. */
export function KitList() {
  const [picked, setPicked] = useState(0);
  const kit = KIT[picked];
  return (
    <div className="split items-center gap-y-8">
      <div
        role="group"
        aria-label="Kit"
        className="grid min-w-0 flex-[1.4_1_min(460px,100%)] grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-3"
      >
        {KIT.map((item, i) => (
          <button
            key={item.serial}
            type="button"
            aria-pressed={i === picked}
            onClick={() => setPicked(i)}
            className={`min-h-[86px] rounded-[14px] px-5 py-4 text-left ${i === picked ? "bg-ink text-white" : "bg-mist hover:bg-line-2"}`}
          >
            <strong className="block text-[18px] font-semibold">{item.name}</strong>
            <span className="mt-1 flex items-center gap-2 text-[16px]">
              <span aria-hidden className={`size-2.5 rounded-full ${DOT[item.state]}`} />
              {item.state}
            </span>
          </button>
        ))}
      </div>
      <div className="min-w-0 flex-[1_1_min(320px,100%)]" aria-live="polite">
        <div className="mx-auto max-w-[400px] rounded-[18px] bg-amber px-8 pb-9 pt-6">
          <span aria-hidden className="mx-auto block size-7 rounded-full bg-white" />
          <p className="h3 mt-6 text-[33px]">{kit.name}</p>
          <p className="mt-1 text-[17px] tabular-nums">{kit.serial}</p>
          <p className="mt-7 border-t border-[#a86f16] pt-5 text-[18px] font-semibold">
            {"holder" in kit ? `${kit.holder} has it` : kit.state}
          </p>
          <p className="mt-1 text-[17px]">{"holder" in kit ? `Since ${kit.since}` : kit.note}</p>
        </div>
      </div>
    </div>
  );
}
