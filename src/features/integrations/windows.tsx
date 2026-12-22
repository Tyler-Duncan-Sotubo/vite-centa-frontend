import Image from "next/image";
import type { ReactNode } from "react";
import appIcon from "@/app/apple-icon.png";
import { Mark, type Tool } from "./marks";

type WindowProps = {
  tool: Tool;
  /** The channel, calendar or list you're looking at. */
  name: string;
  children: ReactNode;
  className?: string;
};

/** A small piece of another tool, as people see it there. */
export function ToolWindow({ tool, name, children, className = "" }: WindowProps) {
  return (
    <div
      className={`flex min-w-0 flex-col overflow-hidden rounded-[18px] bg-white text-ink outline outline-1 outline-[#092c31]/15 ${className}`}
    >
      <p className="flex items-center gap-3 border-b border-line-2 px-5 py-3 text-[16px] font-semibold">
        <Mark tool={tool} small />
        {name}
      </p>
      {children}
    </div>
  );
}

type PostProps = { when: string; title: string; text: string };

/** A message from the CentaHR app in Slack. The words are the ones it really sends. */
export function SlackPost({ when, title, text }: PostProps) {
  return (
    <div className="flex gap-3 border-t border-line-2 px-5 py-5 first-of-type:border-t-0">
      <Image src={appIcon} alt="" sizes="38px" className="size-[38px] shrink-0 rounded-[9px]" />
      <div className="min-w-0 text-[16px] leading-[1.45]">
        <p className="flex flex-wrap items-center gap-x-2">
          <strong className="font-bold">CentaHR</strong>
          <span className="rounded bg-mist px-1.5 text-[14px] text-ink-2">App</span>
          <span className="text-[14px] text-ink-2">{when}</span>
        </p>
        <p className="mt-1 font-bold">{title}</p>
        <p>{text}</p>
        <span
          aria-hidden
          className="mt-3 inline-block rounded-lg border border-line px-3 py-1.5 text-[15px] font-semibold"
        >
          Open in CentaHR
        </span>
      </div>
    </div>
  );
}

type WeekProps = {
  /** Monday to Friday. */
  dates: number[];
  events: { title: string; from: number; to: number; color: string }[];
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

/** A working week with bars across the days. */
function Week({ dates, events }: WeekProps) {
  return (
    <div className="grid flex-1 grid-cols-5 content-start gap-y-2 px-3 pb-6 pt-4">
      {WEEKDAYS.map((day, i) => (
        <p key={day} className="pb-2 text-center text-[14px] leading-tight text-ink-2">
          {day}
          <strong className="display block text-[22px] text-ink">{dates[i]}</strong>
        </p>
      ))}
      {events.map(({ title, from, to, color }) => (
        <p
          key={title}
          className="mx-0.5 rounded-[7px] px-2.5 py-1.5 text-[15px] font-semibold leading-tight"
          style={{ gridColumn: `${from} / ${to + 1}`, background: color }}
        >
          {title}
        </p>
      ))}
    </div>
  );
}

/** The post each weekday morning, when somebody is away. */
export const OutToday = () => (
  <ToolWindow tool="slack" name="#general">
    <SlackPost
      when="Monday, 08:30"
      title="🌴 Out today: 2 people"
      text="Zainab Yusuf and Ngozi Eze"
    />
  </ToolWindow>
);

/** The same week, in the calendar people add to their own. */
export const WhosOut = () => (
  <ToolWindow tool="links" name="Who’s out">
    <Week
      dates={[23, 24, 25, 26, 27]}
      events={[
        { title: "Zainab Yusuf – out", from: 1, to: 4, color: "#d9d0ff" },
        { title: "Ngozi Eze – out", from: 1, to: 2, color: "#ffedc4" },
      ]}
    />
  </ToolWindow>
);

type AccessProps = { name: string; detail: string; status: string; ended?: boolean };

/** One person's line in SalesCenta. */
export function Access({ name, detail, status, ended }: AccessProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line-2 px-5 py-4 first-of-type:border-t-0">
      <p className="min-w-0 text-[16px] leading-[1.45]">
        <strong className="block font-bold">{name}</strong>
        <span className="text-ink-2">{detail}</span>
      </p>
      <span
        className={`rounded-[30px] px-3.5 py-1 text-[15px] font-semibold ${ended ? "bg-[#eef1f3]" : "bg-[#cfeadb]"}`}
      >
        {status}
      </span>
    </div>
  );
}
