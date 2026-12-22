import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import Image from "next/image";
import approvals from "@/assets/phone/approvals.webp";
import leave from "@/assets/phone/leave.webp";
import teamAttendance from "@/assets/phone/team-attendance.webp";
import shoutout from "@/assets/screens/shoutout-card.webp";
import { Handset } from "@/components/ui/media";
import styles from "./month.module.css";

function Paper({
  title,
  note,
  tilt,
  children,
}: {
  title: string;
  note: string;
  tilt: number;
  children: ReactNode;
}) {
  return (
    <div className={styles.paper} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className={styles.paperHead}>
        <strong>{title}</strong>
        <span>{note}</span>
      </div>
      {children}
    </div>
  );
}

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className={styles.row}>
    <span>{label}</span>
    <span>{children}</span>
  </div>
);

const Done = () => <span className={styles.tag}>Done</span>;

const Target = ({ label, percent }: { label: string; percent: number }) => (
  <>
    <Row label={label}>{percent}%</Row>
    <div aria-hidden className={styles.meter}>
      <div style={{ width: `${percent}%` }} />
    </div>
  </>
);

/** A phone standing behind the bottom edge of the day. */
const Standing = ({ src, alt }: { src: StaticImageData; alt: string }) => (
  <div className="h-[470px] self-end overflow-hidden">
    <Handset src={src} alt={alt} style={{ width: 272 }} />
  </div>
);

export type Day = {
  date: number;
  weekday: string;
  /** Colour of the whole section on this day. */
  background: string;
  title: string;
  you: string;
  centa: string;
  art: ReactNode;
};

export const DAYS: Day[] = [
  {
    date: 2,
    weekday: "Monday",
    background: "#ffe3d3",
    title: "Tobi starts, and the paperwork’s done",
    you: "Send one invite.",
    centa:
      "Collects their personal, bank and tax details before day one, then keeps the checklist moving.",
    art: (
      <Paper title="Tobi’s onboarding" note="First day" tilt={-1.6}>
        <Row label="Personal details">
          <Done />
        </Row>
        <Row label="Bank and tax details">
          <Done />
        </Row>
        <Row label="Next of kin">
          <Done />
        </Row>
        <Row label="Laptop handed over">
          <span className={`${styles.tag} ${styles.today}`}>Today</span>
        </Row>
      </Paper>
    ),
  },
  {
    date: 9,
    weekday: "Monday",
    background: "#dcecee",
    title: "You know who’s in before the first meeting",
    you: "Glance at your phone.",
    centa: "Fills in the timesheet as staff clock in: who’s present, late, absent or on leave.",
    art: (
      <Standing
        src={teamAttendance}
        alt="The timesheet in the CentaHR app on Monday 9 November: 86% attendance"
      />
    ),
  },
  {
    date: 12,
    weekday: "Thursday",
    background: "#ffedc4",
    title: "Leave, a claim and a laptop charger",
    you: "Approve or reject.",
    centa: "Sends every request to the right person, and reminds them if they forget.",
    art: (
      <Standing
        src={approvals}
        alt="The approvals screen in the CentaHR app, with leave, a transport claim and a laptop charger to decide"
      />
    ),
  },
  {
    date: 16,
    weekday: "Monday",
    background: "#ece8ff",
    title: "Amara books the end of December",
    you: "Say yes.",
    centa: "Counts the days Amara has left and puts the time off on everyone’s calendar.",
    art: (
      <Standing
        src={leave}
        alt="The leave screen in the CentaHR app: 12 days left and a request for 29 to 31 December"
      />
    ),
  },
  {
    date: 18,
    weekday: "Wednesday",
    background: "#d9e7ff",
    title: "Review week, with the facts ready",
    you: "Have the conversation.",
    centa:
      "Keeps the year’s targets, 1-on-1s and feedback together, so nobody writes from memory.",
    art: (
      <Paper title="Chidi’s review" note="Fourth quarter" tilt={1.6}>
        <Target label="Q4 sales" percent={86} />
        <Target label="New accounts opened" percent={72} />
        <Target label="Coaching the team" percent={90} />
      </Paper>
    ),
  },
  {
    date: 20,
    weekday: "Friday",
    background: "#ffdfe0",
    title: "Someone says well done, out loud",
    you: "Add your clap.",
    centa: "Shows the shoutout to the whole company, and saves it with Chidi’s feedback.",
    art: (
      <Image
        src={shoutout}
        alt="A shoutout from Amara Okafor to Chidi Nwosu for Customer first, with 14 claps and 5 comments"
        sizes="330px"
        className="w-[330px] -rotate-[1.8deg] rounded-[19px]"
      />
    ),
  },
  {
    date: 25,
    weekday: "Wednesday",
    background: "#dcf1e4",
    title: "The pay run is checked two days early",
    you: "Review it and approve.",
    centa: "Works out PAYE, pension and NHF for everyone, and shows the cost next to October’s.",
    art: (
      <Paper title="November pay run" note="Step 2 of 4" tilt={-1.6}>
        <Row label="Monthly gross">₦4,750,000</Row>
        <Row label="PAYE">₦564,622</Row>
        <Row label="Pension and NHF">₦382,375</Row>
        <Row label="Net pay">₦3,803,003</Row>
      </Paper>
    ),
  },
  {
    date: 27,
    weekday: "Friday",
    background: "#fe4b60",
    title: "Payday, and it’s on time",
    you: "Pay from your own bank.",
    centa:
      "You chose Friday the 27th, so the money lands before the weekend. Everyone’s payslip is on their phone.",
    art: (
      <div className="w-[330px] max-w-full rotate-[2.4deg] bg-cream px-[26px] pb-5 pt-7">
        <p className="text-[15px] text-ink-2">Halima Sani, November 2026</p>
        <p className="display mb-0.5 mt-2 text-[41px] leading-none tracking-[-0.035em] tabular-nums">
          ₦394,495
        </p>
        <p className="mb-[18px] font-semibold">Take-home pay</p>
        <Row label="Gross pay">₦500,000</Row>
        <Row label="PAYE">₦65,255</Row>
        <Row label="Pension">₦34,000</Row>
        <Row label="NHF">₦6,250</Row>
      </div>
    ),
  },
];

export const KINDS = {
  attendance: { label: "Attendance", color: "#8fc3c8" },
  people: { label: "People", color: "#f0894a" },
  leave: { label: "Leave", color: "#7b68d8" },
  requests: { label: "Requests", color: "#ffb54d" },
  growth: { label: "Growth", color: "#4a7fd0" },
  culture: { label: "Culture", color: "#e889ae" },
  payrun: { label: "Pay run", color: "#00454e" },
  payday: { label: "Payday", color: "#fe4b60" },
} as const;

type Kind = keyof typeof KINDS;

/** What happens on each working day of November 2026. */
export const WORK: Record<number, Kind[]> = {
  2: ["growth", "people", "attendance"],
  3: ["growth", "people", "attendance"],
  4: ["culture", "people", "attendance"],
  5: ["people", "requests", "attendance"],
  6: ["people", "attendance"],
  9: ["attendance"],
  10: ["growth", "leave", "attendance"],
  11: ["growth", "leave", "attendance"],
  12: ["growth", "requests", "attendance"],
  13: ["culture", "requests", "attendance"],
  16: ["growth", "leave", "attendance"],
  17: ["growth", "attendance"],
  18: ["growth", "requests", "attendance"],
  19: ["growth", "attendance"],
  20: ["culture", "growth", "attendance"],
  23: ["people", "leave", "payrun", "attendance"],
  24: ["people", "leave", "payrun", "attendance"],
  25: ["leave", "payrun", "attendance"],
  26: ["leave", "payrun", "attendance"],
  27: ["payday"],
  30: ["attendance"],
};
