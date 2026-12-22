"use client";

import { motion } from "motion/react";
import { useSyncExternalStore } from "react";
import { clockIn, hoursAhead, onMinute, thisMinute } from "@/lib/clock";
import { OFFICES, type Office } from "@/lib/offices";

const TICKS = Array.from({ length: 12 }, (_, hour) => hour * 30);

function Hand({ angle, jump, className }: { angle: number; jump: boolean; className: string }) {
  return (
    <motion.span
      initial={false}
      animate={{ rotate: angle }}
      // On the hour the hands go back to zero. Without this they'd spin all the way round.
      transition={jump ? { duration: 0 } : { type: "spring", duration: 1.8, bounce: 0.28 }}
      style={{ originY: 1, x: "-50%" }}
      className={`absolute bottom-1/2 left-1/2 rounded-full bg-current ${className}`}
    />
  );
}

function Face({ hour, minute }: { hour: number; minute: number }) {
  const jump = minute === 0;
  return (
    <div
      aria-hidden
      className="relative size-[clamp(132px,15vw,196px)] shrink-0 rounded-full border-[3px] border-current"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        {TICKS.map((angle) => (
          <line
            key={angle}
            x1="50"
            x2="50"
            y1="6"
            y2={angle % 90 ? 11 : 15}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
      </svg>
      <Hand angle={((hour % 12) + minute / 60) * 30} jump={jump} className="h-[25%] w-[7px]" />
      <Hand angle={minute * 6} jump={jump} className="h-[36%] w-[4px]" />
      <span className="absolute left-1/2 top-1/2 -ml-[7px] -mt-[7px] size-3.5 rounded-full bg-current" />
    </div>
  );
}

function OfficeCard({ office, now }: { office: Office; now: number | null }) {
  const clock = now === null ? null : clockIn(office.timeZone, now);
  const look = !clock
    ? "bg-white text-ink"
    : clock.daytime
      ? "bg-amber text-ink"
      : "on-dark bg-deep text-cream";
  return (
    <li
      className={`flex min-w-0 flex-[1_1_min(420px,100%)] flex-wrap items-center justify-between gap-x-8 gap-y-7 rounded-[26px] p-[clamp(24px,3vw,40px)] transition-colors duration-1000 ${look}`}
    >
      <div className="min-w-0">
        <h2 className="display text-[clamp(28px,2.7vw,40px)] leading-none tracking-[-0.03em]">
          {office.city}
        </h2>
        <p className="mt-2 text-[17px]">{office.country}</p>
        <p className="mt-6 text-[17px] font-semibold tabular-nums">
          {clock ? `${clock.time}, ${clock.weekday}` : "\u00a0"}
        </p>
        <address className="mt-2 text-[16px] leading-normal not-italic">
          {office.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <a
          href={office.map}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block py-2 text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]"
        >
          Open {office.city} in Google Maps
        </a>
      </div>
      <Face hour={clock?.hour ?? 0} minute={clock?.minute ?? 0} />
    </li>
  );
}

function difference(now: number) {
  const [croydon, lagos] = OFFICES;
  const hours = hoursAhead(lagos.timeZone, croydon.timeZone, now);
  if (hours === 0) return "Both offices are on the same time at the moment.";
  return `Lagos is ${hours === 1 ? "an hour" : `${hours} hours`} ahead of Croydon at the moment.`;
}

/** Both offices with the time it is there now. Amber by day, dark by night. */
export function OfficeClocks({ ink }: { ink: string }) {
  // The page is built ahead of time, so the clocks only start once it's open in a browser.
  const now = useSyncExternalStore(onMinute, thisMinute, () => null);
  return (
    <div>
      <ul className="flex flex-wrap gap-5">
        {OFFICES.map((office) => (
          <OfficeCard key={office.city} office={office} now={now} />
        ))}
      </ul>
      <p className="mt-5 min-h-[26px] text-[17px]" style={{ color: ink }}>
        {now !== null && difference(now)}
      </p>
    </div>
  );
}
