"use client";

import { motion } from "motion/react";
import { type ReactNode, useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { Access, OutToday, SlackPost, ToolWindow, WhosOut } from "./windows";

type Moment = "leave" | "joins" | "leaves";

const OPTIONS = [
  { value: "leave", label: "Zainab takes leave" },
  { value: "joins", label: "Adaeze joins" },
  { value: "leaves", label: "Femi leaves" },
] as const;

const MOMENTS: Record<Moment, { you: string; then: string; windows: [ReactNode, ReactNode] }> = {
  leave: {
    you: "You approve four days off",
    then: "That’s your part done. On Monday morning the channel knows, and so does the calendar. They say she’s out, never why.",
    windows: [<OutToday key="slack" />, <WhosOut key="calendar" />],
  },
  joins: {
    you: "You add Adaeze and tick SalesCenta",
    then: "CentaHR suggests a role and a store from what her colleagues have. Check them, and her invite is on its way.",
    windows: [
      <ToolWindow key="salescenta" tool="salescenta" name="SalesCenta team">
        <Access name="Adaeze Umeh" detail="Help in the shop, Ikeja" status="Invited" />
        <Access name="Musa Danjuma" detail="Run the store, Ikeja" status="Active" />
      </ToolWindow>,
      <ToolWindow key="slack" tool="slack" name="#general">
        <SlackPost
          when="On her first day"
          title="📣 👋 Welcome, Adaeze Umeh!"
          text="Adaeze Umeh joins us today as Cashier in Retail. Leave a comment to say hello."
        />
      </ToolWindow>,
    ],
  },
  leaves: {
    you: "You start Femi’s leaving checklist",
    then: "The manager hears what’s coming before the last day. After it, the login closes and no customer is left waiting.",
    windows: [
      <ToolWindow key="slack" tool="slack" name="Message to Kemi, the manager">
        <SlackPost
          when="Today"
          title="Deals coming your way"
          text="Femi Ade’s 4 open deals and 2 follow-ups in SalesCenta move to you after Friday 27 November."
        />
      </ToolWindow>,
      <ToolWindow key="salescenta" tool="salescenta" name="SalesCenta team">
        <Access name="Femi Ade" detail="Left the company" status="Switched off" ended />
        <Access name="Kemi Balogun" detail="4 more deals, 2 more follow-ups" status="Active" />
      </ToolWindow>,
    ],
  },
};

/** Three things that happen in every company, and where else each one shows up. */
export function Moments() {
  const [moment, setMoment] = useState<Moment>("leave");
  const [changed, setChanged] = useState(false);
  const { you, then, windows } = MOMENTS[moment];
  return (
    <div>
      <Segmented
        label="Something that happens at work"
        options={OPTIONS}
        value={moment}
        onChange={(value) => {
          setMoment(value);
          setChanged(true);
        }}
      />
      <div
        aria-live="polite"
        className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 min-[900px]:min-h-[265px] min-[900px]:grid-cols-[0.8fr_1fr_1fr]"
      >
        <div className="max-w-[46ch] min-[900px]:pr-4">
          <h2 className="h3 text-[28px]">{you}</h2>
          <p className="mt-3 text-[17px] leading-[1.55] text-[#45521a]">{then}</p>
        </div>
        {windows.map((window, i) => (
          <motion.div
            key={`${moment}-${i}`}
            initial={changed && { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", duration: 0.7, bounce: 0.2, delay: 0.12 * i }}
            className="grid min-w-0"
          >
            {window}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
