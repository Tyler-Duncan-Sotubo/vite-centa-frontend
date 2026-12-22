import { Section, SectionHead } from "@/components/ui/section";
import { H3, Text } from "@/components/ui/type";
import { TRIAL_DAYS } from "@/lib/plans";

const REMINDERS = [14, 18, 20];
const DAYS = Array.from({ length: TRIAL_DAYS }, (_, i) => i + 1);

const look = (day: number) => {
  if (day === 1) return "bg-teal text-white";
  if (day === TRIAL_DAYS) return "bg-ink text-white";
  return REMINDERS.includes(day) ? "bg-amber" : "bg-[#e3efef]";
};
const isMarked = (day: number) => day === 1 || day === TRIAL_DAYS || REMINDERS.includes(day);

const STAGES = [
  {
    when: "Day 1",
    title: "Everything opens",
    text: "Sign up with your name, email and company. We don’t ask for a card.",
    dot: "bg-teal",
  },
  {
    when: "Days 14, 18 and 20",
    title: "We remind you",
    text: "Add a billing email and we’ll write a week, three days and one day before the end.",
    dot: "bg-amber",
  },
  {
    when: `Day ${TRIAL_DAYS}`,
    title: "You choose a plan",
    text: "Pay by bank transfer and carry on. Everything you set up stays as it is.",
    dot: "bg-ink",
  },
  {
    when: "After that",
    title: "If you do nothing",
    text: "Your account can be read but not changed. Your records stay, ready for when you come back.",
    dot: "border-2 border-ink bg-white",
  },
];

export function Trial() {
  return (
    <Section id="trial">
      <SectionHead
        className="mb-12"
        title={`Your ${TRIAL_DAYS} free days, and what comes after`}
        titleWidth={680}
        text="You try Pro, whichever plan you end up on, so you can run a real month with your own staff."
        textWidth="40ch"
      />
      <ol
        aria-hidden
        className="grid grid-cols-[repeat(21,minmax(0,1fr))] gap-1.5 max-[760px]:gap-0.5"
      >
        {DAYS.map((day) => (
          <li
            key={day}
            className={`flex h-16 items-center justify-center rounded-md text-[17px] font-bold max-[760px]:h-11 max-[760px]:rounded-[3px] max-[760px]:text-[0px] ${look(day)}`}
          >
            {isMarked(day) && day}
          </li>
        ))}
      </ol>
      <ol className="mt-10 grid grid-cols-4 gap-x-10 gap-y-9 max-[1000px]:grid-cols-2 max-[520px]:grid-cols-1">
        {STAGES.map((stage) => (
          <li key={stage.when}>
            <span aria-hidden className={`mb-3.5 block size-[18px] rounded-full ${stage.dot}`} />
            <p className="text-[16px] text-ink-2">{stage.when}</p>
            <H3 className="mb-2.5 mt-1.5">{stage.title}</H3>
            <Text small>{stage.text}</Text>
          </li>
        ))}
      </ol>
    </Section>
  );
}
