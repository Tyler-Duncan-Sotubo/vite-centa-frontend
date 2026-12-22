const WAIT = 4000;

/**
 * Draws the eye to something small a link pointed at, such as one course on the shelf. Only
 * things marked with data-point move. The page may still be opening, so this waits for it.
 */
export function pointTo(id: string) {
  const giveUp = performance.now() + WAIT;
  const look = () => {
    const target = document.getElementById(id);
    if (!target) {
      if (performance.now() < giveUp) requestAnimationFrame(look);
      return;
    }
    if (!("point" in target.dataset)) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ring = "0 0 0 3px #ffffff, 0 0 0 7px #14212b";
    const out = { transform: still ? "none" : "translateX(22px)", boxShadow: ring };
    target.animate([{}, { ...out, offset: 0.12 }, { ...out, offset: 0.8 }, {}], {
      duration: 2600,
      delay: 450,
      easing: "ease-out",
    });
  };
  look();
}
