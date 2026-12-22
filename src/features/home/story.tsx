import Link from "next/link";
import { Grow } from "@/components/motion/scroll";
import { StoryVideo } from "@/components/site/story-video";
import { Section } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { SOLUTIONS } from "@/lib/solutions";

export function Story() {
  return (
    <Section bg="var(--color-deep)">
      <div className="flex flex-wrap items-center gap-x-16 gap-y-12">
        <div className="stack flex-[1_1_320px]">
          <H2 width={420}>Hear it from Naka Entertainment</H2>
          <Text color="var(--color-panel-ink)">
            Odinaka Onu, founder and CEO, on running the company with Centa.
          </Text>
          <Link
            href={SOLUTIONS.media.href}
            className="inline-block py-2 text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]"
          >
            CentaHR for media and entertainment
          </Link>
        </div>
        <Grow className="min-w-0 flex-[2_1_min(560px,100%)]">
          <StoryVideo />
        </Grow>
      </div>
    </Section>
  );
}
