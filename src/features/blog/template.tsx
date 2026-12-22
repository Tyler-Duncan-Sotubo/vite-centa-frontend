"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./article-body.module.css";

type State = "ready" | "copied" | "failed";
const LABELS: Record<State, string> = {
  ready: "Copy",
  copied: "Copied",
  failed: "Select and copy",
};

/** Wording to take away and change, with a button that copies it. */
export function Template({ title, children }: { title: string; children: ReactNode }) {
  const words = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("ready");

  useEffect(() => {
    if (state === "ready") return;
    const timer = setTimeout(() => setState("ready"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(words.current?.innerText ?? "");
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <div className={styles.template}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">{title}</p>
        <button
          type="button"
          onClick={copy}
          className="min-h-[44px] rounded-full bg-mist px-5 text-[15px] font-semibold transition-colors hover:bg-line-2"
        >
          <span aria-live="polite">{LABELS[state]}</span>
          <span className="sr-only">: {title}</span>
        </button>
      </div>
      <div ref={words} className={styles.words}>
        {children}
      </div>
    </div>
  );
}
