"use client";

import { animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useStill } from "./use-still";

type Props = { value: number; format: (value: number) => string };

/** A number that counts to its new value. Screen readers only hear where it ends up. */
export function Rolling({ value, format }: Props) {
  const text = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  // React only writes the first value. After that the count does.
  const [first] = useState(() => format(value));
  const still = useStill();

  useEffect(() => {
    const count = animate(shown.current, value, {
      duration: still ? 0 : 0.5,
      ease: "easeOut",
      onUpdate: (now) => {
        shown.current = now;
        if (text.current) text.current.textContent = format(now);
      },
    });
    return () => count.stop();
  }, [value, format, still]);

  return (
    <>
      <span className="sr-only">{format(value)}</span>
      <span ref={text} aria-hidden>
        {first}
      </span>
    </>
  );
}
