"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const REACTIONS = [
  { id: "clap", label: "Clap", emoji: "👏", count: 14 },
  { id: "love", label: "Love", emoji: "❤️", count: 9 },
  { id: "celebrate", label: "Celebrate", emoji: "🎉", count: 6 },
];

/** Where each little emoji flies when you react: across, up, and how it turns. */
const BURST = [
  [-46, -74, -30],
  [-20, -104, 14],
  [6, -86, -12],
  [30, -112, 24],
  [54, -70, 36],
];

export function Claps() {
  const [mine, setMine] = useState<string[]>([]);
  const toggle = (id: string) =>
    setMine((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id]));

  return (
    <div role="group" aria-label="React to Chidi’s shoutout" className="flex flex-wrap gap-2.5">
      {REACTIONS.map(({ id, label, emoji, count }) => {
        const on = mine.includes(id);
        const total = count + (on ? 1 : 0);
        return (
          <motion.button
            key={id}
            whileTap={{ scale: 0.88 }}
            type="button"
            aria-label={`${label}, ${total}`}
            aria-pressed={on}
            onClick={() => toggle(id)}
            className={`relative inline-flex min-h-12 items-center gap-2 rounded-3xl px-[18px] text-[17px] font-semibold tabular-nums focus-visible:outline-ink ${on ? "bg-ink text-white" : "bg-white hover:bg-cream"}`}
          >
            <motion.span aria-hidden animate={{ scale: on ? [1, 1.7, 1] : 1, rotate: on ? [0, -16, 0] : 0 }}>
              {emoji}
            </motion.span>
            {total}
            <AnimatePresence>
              {on && (
                <span aria-hidden className="pointer-events-none absolute left-5 top-2 motion-reduce:hidden">
                  {BURST.map(([x, y, rotate], i) => (
                    <motion.span
                      key={x}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                      animate={{ x, y, rotate, opacity: 0, scale: 1.25 }}
                      transition={{ duration: 0.95, delay: i * 0.04, ease: "easeOut" }}
                      className="absolute"
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}
