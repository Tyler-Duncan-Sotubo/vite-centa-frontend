import { LINKS } from "@/lib/site";

export const TRIAL_LABEL = "Try Centa for free";

/** The two things a visitor can do next. */
export function TryAndDemo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={LINKS.trial} className={`button ${dark ? "button-cream" : "button-primary"}`}>
        {TRIAL_LABEL}
      </a>
      <a href={LINKS.demo} className={`button ${dark ? "button-outline-light" : "button-outline"}`}>
        Book a demo
      </a>
    </div>
  );
}
