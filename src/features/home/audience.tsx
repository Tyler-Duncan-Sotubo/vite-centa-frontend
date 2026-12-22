import Link from "next/link";
import { Section } from "@/components/ui/section";
import { H2 } from "@/components/ui/type";
import { SOLUTIONS } from "@/lib/solutions";

const READERS = [
  {
    title: "If you own the business",
    more: SOLUTIONS.owners,
    points: [
      [
        "See what payroll will cost",
        "Gross pay, deductions and the change from last month, before you approve.",
      ],
      [
        "Approve from your phone",
        "Leave, reimbursements and pay runs wait for you in one list.",
      ],
      ["Start without an HR team", "Setup checklists take you through each part in order."],
      [
        "Hear the good news too",
        "Shoutouts show you who’s going out of their way, even when you’re not in the building.",
      ],
    ],
  },
  {
    title: "If you run HR",
    more: SOLUTIONS.hr,
    points: [
      [
        "Stop chasing people",
        "Requests go to the right manager, with reminders until they answer.",
      ],
      [
        "Find any record in seconds",
        "Contracts, job changes, leave and pay sit on each person’s profile.",
      ],
      [
        "Reports without the spreadsheet",
        "Headcount, turnover, attendance, leave and payroll, ready to download.",
      ],
      [
        "Give people a reason to log in",
        "The feed and chat sit where staff already check leave and payslips, so company news gets seen.",
      ],
    ],
  },
];

export function Audience() {
  return (
    <Section bg="var(--color-ice)">
      <H2 width={760}>Built for the owner and the HR manager</H2>
      <div className="mt-12 flex flex-wrap gap-x-20 gap-y-12">
        {READERS.map((reader) => (
          <div key={reader.title} className="min-w-0 flex-[1_1_min(420px,100%)]">
            <h3 className="h3 mb-5 text-[26px]">{reader.title}</h3>
            {reader.points.map(([title, text]) => (
              <div key={title} className="border-t border-[#a9c6c9] py-[18px]">
                <strong className="text-[17px]">{title}</strong>
                <p className="mt-1 text-[16px] leading-normal text-[#35505a]">{text}</p>
              </div>
            ))}
            <Link
              href={reader.more.href}
              className="mt-2 inline-block py-2 text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]"
            >
              CentaHR for {reader.more.name.replace("Business", "business")}
            </Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
