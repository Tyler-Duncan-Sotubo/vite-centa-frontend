import approvals from "@/assets/phone/approvals.webp";
import clockIn from "@/assets/phone/clock-in.webp";
import managerHome from "@/assets/phone/manager-home.webp";
import { Handset } from "@/components/ui/media";
import { Section } from "@/components/ui/section";
import { StoreBadges } from "@/components/ui/store-badges";
import { H2, H3, Text } from "@/components/ui/type";

const INK = "#463d72";

const PHONES = [
  {
    title: "Your staff",
    text: "Clock in, ask for leave, claim money back and open payslips.",
    src: clockIn,
    alt: "The staff home screen, clocked in",
  },
  {
    title: "Your managers",
    text: "Approve leave, claims and timesheet fixes in a tap.",
    src: approvals,
    alt: "The approvals screen with requests to approve or reject",
  },
  {
    title: "You",
    text: "See who’s in and what’s waiting, wherever you are.",
    src: managerHome,
    alt: "The manager’s home screen with today’s attendance",
  },
];

export function PhoneApp() {
  return (
    <Section bg="var(--color-lilac)" className="pb-0 pt-[104px] max-[760px]:pt-[72px]">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <H2 width={620}>One app for the whole company</H2>
        <div className="flex flex-col gap-5">
          <Text color={INK}>On iPhone and Android, included in every plan.</Text>
          <StoreBadges />
        </div>
      </div>
      <div className="mt-[52px] flex flex-wrap gap-x-10 gap-y-12">
        {PHONES.map((phone) => (
          <div key={phone.title} className="flex min-w-0 flex-[1_1_260px] flex-col gap-7">
            <div>
              <H3>{phone.title}</H3>
              <Text small color={INK} width="32ch" className="mt-2 min-h-[78px]">
                {phone.text}
              </Text>
            </div>
            <div className="h-[400px] overflow-hidden">
              <Handset src={phone.src} alt={phone.alt} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
