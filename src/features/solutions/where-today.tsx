"use client";

import { useState } from "react";

type Place = {
  name: string;
  short: string;
  /** Middle of the place, on a 720 × 440 map. */
  x: number;
  y: number;
  ok: boolean;
  says: string;
  why: string;
};

const PLACES: Place[] = [
  {
    name: "At the office",
    short: "Office",
    x: 190,
    y: 150,
    ok: true,
    says: "Clocked in at 08:54",
    why: "Everyone can clock in at any of your offices.",
  },
  {
    name: "At home",
    short: "Home",
    x: 545,
    y: 115,
    ok: true,
    says: "Clocked in at 08:54",
    why: "Home is one of the places you’ve approved for her.",
  },
  {
    name: "At a client’s",
    short: "Client",
    x: 480,
    y: 335,
    ok: true,
    says: "Clocked in at 08:54",
    why: "You approved it for this project. You can take it away when the work ends.",
  },
  {
    name: "At a café",
    short: "Café",
    x: 160,
    y: 355,
    ok: false,
    says: "You are not at a valid company location.",
    why: "Nobody has approved the café, so it doesn’t count as work.",
  },
];

const RING = 74;

/** Move Kemi around the map and see where a clock-in goes through. */
export function WhereToday() {
  const [at, setAt] = useState(0);
  const place = PLACES[at];
  return (
    <div className="split items-stretch gap-y-6">
      <div className="min-w-0 flex-[1.5_1_min(480px,100%)] overflow-hidden rounded-[26px] bg-white">
        <svg viewBox="0 0 720 440" className="block w-full" aria-hidden>
          <rect width="720" height="440" fill="#f3f5f6" />
          <g fill="none" stroke="#ffffff" strokeLinecap="round">
            <path d="M-20 245C140 215 300 262 420 232S640 210 740 238" strokeWidth="26" />
            <path d="M322 -20C300 110 352 210 336 460" strokeWidth="22" />
            <path d="M620 -20C650 120 600 280 640 460" strokeWidth="14" />
            <path d="M-20 60C110 84 220 40 320 62" strokeWidth="12" />
            <path d="M336 390C450 420 560 392 740 404" strokeWidth="12" />
          </g>
          {PLACES.map(({ short, x, y, ok }) => (
            <g key={short}>
              {ok && <circle cx={x} cy={y} r={RING} fill="#d9d0ff" stroke="#7b68d8" strokeWidth="2" />}
              <rect x={x - 17} y={y - 17} width="34" height="34" rx="7" fill="#14212b" />
              <text
                x={x}
                y={y + 46}
                textAnchor="middle"
                fontSize="21"
                fontWeight="600"
                fill="#14212b"
              >
                {short}
              </text>
            </g>
          ))}
          <g
            style={{
              transform: `translate(${place.x + 30}px, ${place.y - 34}px)`,
              transition: "transform 0.45s ease",
            }}
          >
            <circle r="22" fill={place.ok ? "#00626f" : "#c9601a"} stroke="#ffffff" strokeWidth="4" />
            <text textAnchor="middle" y="7" fontSize="20" fontWeight="600" fill="#ffffff">
              K
            </text>
          </g>
        </svg>
        <div role="group" aria-label="Where Kemi is" className="flex flex-wrap gap-2 p-5">
          {PLACES.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`option ${i === at ? "bg-teal text-white" : "bg-mist hover:bg-line-2"}`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        className="stack min-w-0 flex-[1_1_min(300px,100%)] justify-center rounded-[26px] bg-panel p-9 text-cream max-[520px]:px-6"
      >
        <p className="text-[17px] text-panel-ink">Kemi taps Clock in {place.name.toLowerCase()}</p>
        <p className="h3 text-[30px]">{place.says}</p>
        <p className="copy text-panel-ink">{place.why}</p>
      </div>
    </div>
  );
}
