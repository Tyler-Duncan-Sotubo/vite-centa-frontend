"use client";

import Image from "next/image";
import { useState } from "react";
import poster from "@/assets/naka-entertainment.jpg";

/** Naka Entertainment's own words. The film only loads once someone presses play. */
export function StoryVideo({ first, className = "" }: { first?: boolean; className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`relative aspect-video overflow-hidden rounded-[20px] bg-black ${className}`}>
      {playing ? (
        <video
          src="/videos/naka-entertainment.mp4"
          controls
          autoPlay
          playsInline
          aria-label="Naka Entertainment’s story"
          className="size-full"
        />
      ) : (
        <button
          type="button"
          aria-label="Play Naka Entertainment’s story"
          onClick={() => setPlaying(true)}
          className="group block size-full rounded-[20px] -outline-offset-[6px]"
        >
          <Image
            src={poster}
            alt="Odinaka Onu, founder and CEO of Naka Entertainment"
            sizes="(max-width: 960px) 92vw, 800px"
            preload={first}
            className="size-full object-cover"
          />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 -ml-11 -mt-11 grid size-[88px] place-items-center rounded-full bg-teal transition-transform group-hover:scale-105"
          >
            <svg width="30" height="34" viewBox="0 0 30 34" className="ml-1.5">
              <path d="M0 0L30 17L0 34Z" fill="#ffffff" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
