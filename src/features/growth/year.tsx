"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";

/** What CentaHR kept, and what you'd remember without it. */
const YEAR: { month: string; kept: string; remembered?: string }[] = [
  { month: "Jan", kept: "Goal set: stock losses under 1%" },
  { month: "Feb", kept: "1-on-1: asked for cover on Saturdays" },
  { month: "Mar", kept: "Praise from Kemi for the stock count" },
  { month: "Apr", kept: "Losses at 1.4%, on the way down" },
  { month: "May", kept: "1-on-1: wants to train new staff" },
  { month: "Jun", kept: "Finished New Manager Essentials" },
  { month: "Jul", kept: "Feedback from Tunde on promos" },
  { month: "Aug", kept: "Losses back up to 1.9%" },
  { month: "Sep", kept: "Shoutout for training David" },
  { month: "Oct", kept: "Losses at 0.9%, target met", remembered: "Something about stock?" },
  { month: "Nov", kept: "1-on-1: ready for a second branch", remembered: "Was she late twice?" },
  {
    month: "Dec",
    kept: "Appraisal, with all of this in it",
    remembered: "Appraisal due on Friday",
  },
];

const SOURCES = [
  { value: "memory", label: "From memory" },
  { value: "centa", label: "From CentaHR" },
] as const;

export function Year() {
  const [source, setSource] = useState<(typeof SOURCES)[number]["value"]>("memory");
  return (
    <>
      <div className="mb-[22px] flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <h2 className="h3">
          Amara’s year, as you sit down to review it
        </h2>
        <Segmented
          label="What you have to go on"
          options={SOURCES}
          value={source}
          onChange={setSource}
        />
      </div>
      <ol className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-2.5 max-[460px]:grid-cols-2">
        {YEAR.map(({ month, kept, remembered }) => {
          const text = source === "centa" ? kept : remembered;
          return (
            <li
              key={month}
              className={`flex min-h-[138px] flex-col gap-2 rounded-xl px-[18px] py-4 transition-colors duration-250 ${text ? "bg-white" : "bg-white/35 text-[#45586f]"}`}
            >
              <strong className="display text-[21px] leading-none tracking-[-0.02em]">
                {month}
              </strong>
              <span className="text-[16px] leading-[1.35]">{text ?? "Can’t remember"}</span>
            </li>
          );
        })}
      </ol>
    </>
  );
}
