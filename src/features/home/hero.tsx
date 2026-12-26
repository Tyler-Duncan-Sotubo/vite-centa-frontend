import { TryAndDemo } from "@/components/ui/cta";
import { HeroFilm } from "./hero-film";

/** The words and the film side by side, so both are on the first screen. On phones the film goes under. */
export function Hero() {
  return (
    <section className="hero on-dark overflow-x-clip bg-panel px-[clamp(20px,5vw,80px)] pb-[clamp(72px,7vw,104px)] text-cream">
      <div className="wrap grid items-center gap-x-14 gap-y-12 max-lg:grid-cols-1 lg:grid-cols-[5fr_7fr]">
        <div className="flex flex-col items-center gap-[26px] text-center lg:items-start lg:text-left">
          <h1 className="h1 max-w-[10.4em] text-[clamp(40px,4.3vw,60px)] leading-[0.96]">
            HR and payroll, done by payday
          </h1>
          <p className="copy max-w-[52ch] text-pretty text-[18px] leading-normal text-panel-ink">
            HR and payroll software for Nigerian businesses, with one place for your whole team to
            talk, celebrate and say thank you.
          </p>
          <TryAndDemo dark />
          <p className="text-panel-ink">Free for 21 days, with every module.</p>
        </div>
        <HeroFilm />
      </div>
    </section>
  );
}
