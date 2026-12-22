"use client";

import { useEffect } from "react";
import { pointTo } from "@/lib/point-to";

/**
 * Next.js does nothing when a link goes to the address you're already on, so the click looks
 * broken. This scrolls there again, for every link on the site.
 */
export function LinkScroll() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.origin !== location.origin) return;
      // The browser looks after plain jump links by itself.
      if (link.getAttribute("href")?.startsWith("#")) return;

      const id = decodeURIComponent(link.hash.slice(1));
      if (link.href === location.href) {
        // Next.js would save this scroll up and use it on the next page instead.
        event.preventDefault();
        // Wait a moment, so an open menu has closed and the page can move.
        requestAnimationFrame(() => {
          if (id) document.getElementById(id)?.scrollIntoView();
          else window.scrollTo({ top: 0 });
        });
      }
      if (id) pointTo(id);
    };
    // On the way down, before Next.js changes the address.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
