"use client";

import Image from "next/image";
import { useState } from "react";
import poster from "@/assets/naka-entertainment.jpg";
import { Film } from "@/components/ui/film";

/** Naka Entertainment's own words. */
export function StoryVideo({ first, className }: { first?: boolean; className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <Film
      src="/videos/naka-entertainment.mp4"
      name="Naka Entertainment’s story"
      playing={playing}
      onPlaying={setPlaying}
      className={className}
    >
      <Image
        src={poster}
        alt="Odinaka Onu, founder and CEO of Naka Entertainment"
        sizes="(max-width: 960px) 92vw, 800px"
        preload={first}
        className="size-full object-cover"
      />
    </Film>
  );
}
