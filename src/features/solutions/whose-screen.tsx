"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";

type State = "in" | "late" | "leave" | "out";
type Person = [name: string, state: State, says: string];

const BRANCHES: { name: string; manager: string; staff: Person[] }[] = [
  {
    name: "Ikeja",
    manager: "Amara",
    staff: [
      ["Tunde", "in", "In at 07:52"],
      ["Zainab", "in", "In at 07:58"],
      ["Chidi", "late", "Late, 08:26"],
      ["Halima", "in", "In at 07:49"],
      ["Emeka", "leave", "On leave"],
      ["Funke", "in", "In at 08:03"],
    ],
  },
  {
    name: "Lekki",
    manager: "David",
    staff: [
      ["Yemi", "in", "In at 08:01"],
      ["Ngozi", "in", "In at 07:44"],
      ["Ibrahim", "in", "In at 07:59"],
      ["Bola", "in", "In at 08:06"],
      ["Sade", "late", "Late, 08:31"],
    ],
  },
  {
    name: "Abuja",
    manager: "Kemi",
    staff: [
      ["Musa", "in", "In at 07:55"],
      ["Grace", "out", "Not in yet"],
      ["Ifeoma", "in", "In at 08:00"],
      ["Sani", "in", "In at 07:51"],
    ],
  },
];

const LOOK: Record<State, string> = {
  in: "bg-[#cfeadb]",
  late: "bg-[#ffdfa8]",
  leave: "bg-[#ddd5ff]",
  out: "outline-[1.5px] outline-dashed outline-[#8b96a0] -outline-offset-[1.5px]",
};

const VIEWS = [
  { value: "you", label: "You" },
  ...BRANCHES.map(({ manager, name }) => ({ value: name, label: `${manager}, ${name}` })),
];

/** The same morning, as the owner and as each branch's manager see it. */
export function WhoseScreen() {
  const [view, setView] = useState("you");
  const shown = view === "you" ? BRANCHES : BRANCHES.filter((branch) => branch.name === view);
  const staff = shown.flatMap((branch) => branch.staff);
  const here = staff.filter(([, state]) => state === "in" || state === "late").length;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <Segmented label="Whose screen" options={VIEWS} value={view} onChange={setView} />
        <p className="copy font-semibold" aria-live="polite">
          {view === "you"
            ? `You see everyone: ${here} of ${staff.length} in at 08:35`
            : `${shown[0].manager} sees ${shown[0].name}: ${here} of ${staff.length} in at 08:35`}
        </p>
      </div>
      <div className="rounded-[26px] bg-white px-9 py-8 max-[520px]:px-5">
        <div className="flex flex-col gap-8">
          {shown.map((branch) => (
            <section key={branch.name} aria-label={branch.name}>
              <h2 className="h3">{branch.name}</h2>
              <ul className="mt-3.5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,150px),1fr))] gap-3">
                {branch.staff.map(([name, state, says]) => (
                  <li key={name} className={`rounded-[14px] px-[18px] py-3.5 ${LOOK[state]}`}>
                    <strong className="block text-[17px] font-semibold">{name}</strong>
                    <span className="text-[16px] tabular-nums">{says}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
