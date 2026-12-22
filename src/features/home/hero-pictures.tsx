"use client";

import { motion, useScroll, useTransform } from "motion/react";
import clockIn from "@/assets/phone/clock-in.webp";
import home from "@/assets/screens/home.webp";
import { useStill } from "@/components/motion/use-still";
import { Handset, Screen } from "@/components/ui/media";

/** How far down the page both pictures have finished moving. */
const DONE = 620;

/**
 * The dashboard comes up leaning back, and stands up straight as you scroll. The phone swings in
 * beside it and rides up faster, so it feels closer.
 */
export function HeroPictures() {
  const still = useStill();
  const { scrollY } = useScroll();
  const lean = useTransform(scrollY, [0, DONE], still ? [0, 0] : [16, 0]);
  const lift = useTransform(scrollY, [0, DONE], still ? [0, 0] : [0, -110]);

  return (
    <div className="relative mt-14 h-[clamp(230px,46vw,640px)] overflow-hidden">
      <motion.div
        initial={{ y: 140 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", duration: 1.5, bounce: 0.12 }}
        className="mx-auto max-w-[1120px]"
      >
        <motion.div
          style={{ rotateX: lean, transformPerspective: 1400, originY: 0 }}
          className="overflow-hidden rounded-t-2xl"
        >
          <Screen
            first
            src={home}
            alt="The CentaHR dashboard: approvals waiting, the next payday, company feed and who is on leave"
            sizes="(max-width: 1240px) 92vw, 1120px"
            className="w-full"
          />
        </motion.div>
      </motion.div>
      <motion.div style={{ y: lift }} className="absolute right-0 top-[23%]">
        <motion.div
          initial={{ x: 260, rotate: 14 }}
          animate={{ x: 0, rotate: 0 }}
          transition={{ type: "spring", duration: 1.4, bounce: 0.34, delay: 0.25 }}
        >
          <Handset
            first
            src={clockIn}
            alt="The CentaHR app, clocked in"
            style={{ width: "clamp(96px, 17vw, 238px)" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
