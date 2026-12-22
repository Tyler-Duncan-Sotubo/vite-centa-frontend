"use client";

import type { AnimationOptions, DOMKeyframesDefinition, animate as Animate } from "motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Move = { frames: DOMKeyframesDefinition; options: AnimationOptions };

const RISE: Move = {
  frames: { opacity: [0, 1], y: [40, 0] },
  options: { duration: 0.8, ease: OUT },
};

/** How things arrive as you scroll to them. The first match wins. */
const MOVES: [selector: string, move: Move][] = [
  // Cards that arrive one after another, each in one piece.
  ["[data-rise]", RISE],
  // Headings are uncovered from the top down.
  [
    "h2",
    {
      frames: {
        opacity: [0, 1],
        y: [34, 0],
        clipPath: ["inset(0% 0% 100% 0%)", "inset(-10% -10% -25% -10%)"],
      },
      options: { duration: 0.95, ease: OUT },
    },
  ],
  // Phones bounce up.
  [
    ".handset",
    {
      frames: { opacity: [0, 1], y: [150, 0], rotate: [5, 0] },
      options: { type: "spring", duration: 1.1, bounce: 0.32 },
    },
  ],
  // Dashboard pictures start leaning back and stand up.
  [
    ".screen, .crop",
    {
      frames: {
        opacity: [0, 1],
        y: [80, 0],
        rotateX: [22, 0],
        scale: [0.92, 1],
        transformPerspective: [1100, 1100],
      },
      options: { duration: 1.15, ease: OUT },
    },
  ],
  // A step's words wait for the line to reach them.
  [
    ".steps li > *",
    { frames: { opacity: [0, 1], y: [18, 0] }, options: { duration: 0.6, delay: 0.25, ease: OUT } },
  ],
  [".features li, .questions details, .copy, dl > div", RISE],
];
const NAMED = MOVES.map(([selector]) => selector).join(", ");

const LINE: Move = { frames: { "--draw": [0, 1] }, options: { duration: 0.7, ease: "easeInOut" } };

/** Seconds between things that arrive together, and the longest anything waits for its turn. */
const GAP = 0.08;
const STEP_GAP = 0.3;
const LONGEST = 0.9;

/** Everything on the page that moves, and how. */
function findMoves(main: HTMLElement) {
  const moves = new Map<HTMLElement, Move>();
  const add = (selector: string, move: Move) => {
    for (const el of main.querySelectorAll<HTMLElement>(selector)) {
      if (el.closest(".hero, [data-still]")) continue;
      // Something inside a moving thing already moves with it.
      if ([...moves.keys()].some((other) => other !== el && other.contains(el))) continue;
      if (!moves.has(el)) moves.set(el, move);
    }
  };
  for (const [selector, move] of MOVES) add(selector, move);
  // Whatever is left in a section arrives as one piece.
  for (const el of main.querySelectorAll<HTMLElement>(".wrap > *")) {
    if (moves.has(el) || el.matches(".steps") || el.closest(".hero, [data-still]")) continue;
    if (!el.querySelector(`${NAMED}, [data-still]`)) moves.set(el, RISE);
  }
  return moves;
}

function start(main: HTMLElement, animate: typeof Animate) {
  const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
  const waiting = new Map<Element, Move>();
  const show = (el: HTMLElement) => {
    for (const name of ["opacity", "transform", "clip-path", "--draw"]) el.style.removeProperty(name);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const arrived = entries.filter((entry) => entry.isIntersecting && waiting.has(entry.target));
      // Steps go one after another, counting from the first one that's on the screen.
      const steps = [...new Set(arrived.map(({ target }) => target.closest(".steps li")))].filter(
        (step) => step !== null,
      );
      arrived.forEach(({ target }, i) => {
        const el = target as HTMLElement;
        const move = waiting.get(el);
        if (!move) return;
        waiting.delete(el);
        observer.unobserve(el);

        const step = el.closest(".steps li");
        const turn = step ? steps.indexOf(step) * STEP_GAP : Math.min(i * GAP, LONGEST);
        const delay = turn + (Number(move.options.delay) || 0);
        animate(el, move.frames, { ...move.options, delay }).then(() => {
          // Motion writes its last frame after it says it has finished.
          requestAnimationFrame(() => requestAnimationFrame(() => show(el)));
        });
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  for (const [el, move] of findMoves(main)) {
    if (!below(el)) continue;
    // Hidden, but not moved yet, so links to a part of the page still land in the right place.
    el.style.opacity = "0";
    waiting.set(el, move);
    observer.observe(el);
  }
  for (const el of main.querySelectorAll<HTMLElement>(".steps li")) {
    if (!below(el)) continue;
    el.style.setProperty("--draw", "0");
    waiting.set(el, LINE);
    observer.observe(el);
  }

  return () => {
    observer.disconnect();
    for (const el of waiting.keys()) show(el as HTMLElement);
  };
}

/**
 * Moves things into place as people scroll to them, on every page. Pages are complete without it:
 * only things below the screen are hidden, and only once Motion has loaded to show them again.
 */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let left = false;
    // Loaded on its own, after the page, so nobody on a slow connection waits for it.
    import("motion").then(
      ({ animate }) => {
        const main = document.getElementById("main");
        if (main && !left) stop = start(main, animate);
      },
      () => {}, // Without it the page just stays still.
    );
    return () => {
      left = true;
      stop?.();
    };
  }, [pathname]);

  return null;
}
