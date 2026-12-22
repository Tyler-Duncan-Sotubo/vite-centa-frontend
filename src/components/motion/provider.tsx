"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Nothing slides or grows for people who've asked their device for less movement. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
