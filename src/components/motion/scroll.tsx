"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { useStill } from "./use-still";

type Props = { children: ReactNode; className?: string };

/** Slides past at its own speed while the page scrolls. `by` is how far, in pixels. */
export function Drift({ children, className, by }: Props & { by: number }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [by, -by]);
  return (
    <div ref={box} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/** Opens up to full size as it reaches the middle of the screen. */
export function Grow({ children, className }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [0.78, 1]);
  return (
    <div ref={box} data-still className={className}>
      <motion.div style={{ scale }}>{children}</motion.div>
    </div>
  );
}
