import { TryAndDemo } from "@/components/ui/cta";
import { HeroPictures } from "./hero-pictures";

export function Hero() {
  return (
    <section className="hero on-dark bg-panel px-[clamp(20px,5vw,80px)] pt-6 text-cream">
      <div className="wrap">
        <div className="mt-[124px] flex flex-col items-center gap-[26px] text-center max-[760px]:mt-[108px]">
          <h1 className="h1 max-w-[10.4em] text-[clamp(40px,5vw,78px)] leading-[0.96]">
            HR and payroll, done by payday
          </h1>
          <p className="copy max-w-[52ch] text-[18px] leading-normal text-panel-ink">
            HR and payroll software for Nigerian businesses, with one place for your whole team to
            talk, celebrate and say thank you.
          </p>
          <TryAndDemo dark />
          <p className="text-panel-ink">Free for 21 days, with every module.</p>
        </div>
        <HeroPictures />
      </div>
    </section>
  );
}
