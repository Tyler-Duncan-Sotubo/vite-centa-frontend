"use client";

import { useEffect } from "react";
import { type Arrival, arrivalFrom, withArrival } from "@/lib/arrival";
import { LINKS } from "@/lib/site";

/** Lasts as long as the visit's page does, and moving around the site keeps it. */
let arrival: Arrival | undefined;

/** Adds how the visitor arrived to a sign-up link, as it is used. */
export function SignupSource() {
  useEffect(() => {
    arrival ??= arrivalFrom(location.href, document.referrer);

    const onUse = (event: Event) => {
      const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (link && arrival && link.href.split("?")[0] === LINKS.trial) {
        link.href = withArrival(LINKS.trial, arrival);
      }
    };
    // Pressing covers a new tab and the right-click menu. Clicking covers the keyboard.
    window.addEventListener("pointerdown", onUse, true);
    window.addEventListener("click", onUse, true);
    return () => {
      window.removeEventListener("pointerdown", onUse, true);
      window.removeEventListener("click", onUse, true);
    };
  }, []);
  return null;
}
