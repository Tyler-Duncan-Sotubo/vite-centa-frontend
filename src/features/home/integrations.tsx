import Link from "next/link";
import { Section, SectionHead } from "@/components/ui/section";
import { H3, Text } from "@/components/ui/type";
import { Access, OutToday, ToolWindow, WhosOut } from "@/features/integrations/windows";

const PLACES = [
  {
    name: "Slack",
    text: "Company news and who’s out go to your channel. Approvals and answers go to each person.",
    window: <OutToday />,
  },
  {
    name: "The calendar on your phone",
    text: "Add who’s out, public holidays and your own shifts to Google, Outlook or Apple Calendar.",
    window: <WhosOut />,
  },
  {
    name: "SalesCenta",
    text: "New hires get into your shop, and leavers are switched off. Their deals go to their manager.",
    window: (
      <ToolWindow tool="salescenta" name="SalesCenta team">
        <Access name="Adaeze Umeh" detail="Help in the shop, Ikeja" status="Invited" />
        <Access name="Femi Ade" detail="Left the company" status="Switched off" ended />
      </ToolWindow>
    ),
  },
];

/** The tools CentaHR passes news on to. */
export function Integrations() {
  return (
    <Section id="integrations" bg="var(--color-panel)" className="py-[104px] max-[760px]:py-[72px]">
      <SectionHead
        title="Do it in CentaHR, and your other tools know"
        titleWidth={760}
        text="Connect the ones you use once. They’re part of every plan."
        textWidth="34ch"
        textColor="var(--color-panel-ink)"
      />
      <div className="grid grid-cols-1 gap-x-7 gap-y-14 min-[960px]:grid-cols-3">
        {PLACES.map(({ name, text, window }) => (
          <div key={name} data-rise className="flex min-w-0 flex-col">
            <H3>{name}</H3>
            <Text small color="var(--color-panel-ink)" width="42ch" className="mb-7 mt-2">
              {text}
            </Text>
            <div className="grid flex-1">{window}</div>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-[#2c5a60] pt-7">
        <p className="max-w-[62ch] text-[17px] leading-[1.5] text-panel-ink">
          Coming soon: 1-on-1s, interviews and leave written straight onto your Google or Outlook
          calendar.
        </p>
        <Link href="/integrations" className="button button-cream">
          See all integrations
        </Link>
      </div>
    </Section>
  );
}
