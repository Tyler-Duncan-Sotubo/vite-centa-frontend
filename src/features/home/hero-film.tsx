"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import clockIn from "@/assets/phone/clock-in.webp";
import home from "@/assets/screens/home.webp";
import { Film } from "@/components/ui/film";
import { Handset, Screen } from "@/components/ui/media";

const LABEL = "Watch the film, 48 seconds";
const AWAY = { x: 260, rotate: 14 };

/** The main film, with the dashboard as its cover. The phone swings in over one corner, and leaves when it plays. */
export function HeroFilm() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="enter relative">
      <Film
        src="/videos/centahr-film.mp4"
        captions="/videos/centahr-film.vtt"
        name="The CentaHR film"
        label={LABEL}
        playing={playing}
        onPlaying={setPlaying}
        button="bg-amber text-deep"
      >
        <Screen
          first
          src={home}
          alt=""
          sizes="(max-width: 1023px) 92vw, 700px"
          className="size-full object-cover object-top"
        />
        <span
          aria-hidden
          className="absolute bottom-[5%] left-[4%] rounded-full bg-cream px-4 py-2 text-[15px] font-semibold text-deep max-[520px]:px-3 max-[520px]:py-1.5 max-[520px]:text-[14px]"
        >
          {LABEL}
        </span>
      </Film>
      <AnimatePresence>
        {!playing && (
          <motion.div
            initial={AWAY}
            animate={{ x: 0, rotate: 0 }}
            exit={{ ...AWAY, opacity: 0 }}
            transition={{ type: "spring", duration: 1.1, bounce: 0.3 }}
            className="pointer-events-none absolute -bottom-[8%] -right-[2.5%] w-[19%]"
          >
            <Handset first src={clockIn} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
