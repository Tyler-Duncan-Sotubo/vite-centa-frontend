import { TryAndDemo } from "@/components/ui/cta";
import { Section } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";

/** The last thing before the footer. They share a background, so they read as one. */
export function Closing({ title }: { title: string }) {
  return (
    <Section bg="var(--color-panel)" className="pb-[88px]">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <H2 width={620}>{title}</H2>
        <div className="flex flex-col gap-3.5">
          <TryAndDemo dark />
          <Text small color="var(--color-panel-ink)">
            Free for 21 days, with every module.
          </Text>
        </div>
      </div>
    </Section>
  );
}
