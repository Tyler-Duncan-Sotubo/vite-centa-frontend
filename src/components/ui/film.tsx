"use client";

import { type ReactNode, useState } from "react";

type FilmProps = {
  src: string;
  /** What it's called when it's read out. */
  name: string;
  /** Words on the cover, such as "Watch the film, 23 seconds". */
  label?: string;
  /** A .vtt file of what's said. */
  captions?: string;
  /** Told when it starts, and when the cover comes back. */
  onPlaying?: (playing: boolean) => void;
  /** Play button colours. */
  button?: string;
  className?: string;
  /** The cover. */
  children: ReactNode;
};

/** Started from the click itself, because phones only allow sound straight after a tap. */
const begin = (video: HTMLVideoElement | null) => {
  video?.focus({ preventScroll: true });
  // If the browser still says no, the player's own play button is there.
  video?.play().catch(() => {});
};

/** A film behind its cover. It only loads once someone presses play, and the cover returns after. */
export function Film({
  src,
  name,
  label,
  captions,
  onPlaying,
  button = "bg-teal text-white",
  className = "",
  children,
}: FilmProps) {
  const [playing, setPlaying] = useState(false);
  const turn = (on: boolean) => {
    setPlaying(on);
    onPlaying?.(on);
  };
  return (
    <div className={`relative aspect-video overflow-hidden rounded-[20px] bg-black ${className}`}>
      {playing ? (
        <video
          ref={begin}
          src={src}
          controls
          playsInline
          aria-label={name}
          onEnded={() => turn(false)}
          className="size-full"
        >
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
        </video>
      ) : (
        <button
          type="button"
          aria-label={label ?? `Play ${name}`}
          onClick={() => turn(true)}
          className="group block size-full rounded-[20px] -outline-offset-[6px]"
        >
          {children}
          <span
            aria-hidden
            className={`absolute left-1/2 top-1/2 grid size-[88px] -translate-1/2 place-items-center rounded-full transition-transform group-hover:scale-105 max-[520px]:size-16 ${button}`}
          >
            <svg viewBox="0 0 30 34" className="ml-[7%] w-[34%]">
              <path d="M0 0L30 17L0 34Z" fill="currentColor" />
            </svg>
          </span>
          {label && (
            <span
              aria-hidden
              className="absolute bottom-[5%] left-[4%] rounded-full bg-cream px-4 py-2 text-[15px] font-semibold text-deep max-[520px]:px-3 max-[520px]:py-1.5 max-[520px]:text-[14px]"
            >
              {label}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
