import { courseId } from "@/lib/courses";

type Shelf = { name: string; look: string; courses: [title: string, lessons: number][] };

/** Matches the course library in the backend. */
const SHELVES: Shelf[][] = [
  [
    {
      name: "Customer service",
      look: "bg-amber",
      courses: [
        ["Customer Service: Essentials", 14],
        ["Customer Service: Difficult Situations", 11],
        ["Selling in Store", 8],
        ["Hotel and Restaurant Service", 8],
        ["Customer Service: Leading a Service Team", 7],
      ],
    },
    {
      name: "Everyone",
      look: "bg-[#8fd0ad]",
      courses: [
        ["Using Centa HR", 9],
        ["Professional Communication", 8],
        ["Cyber Safety", 8],
        ["Using AI at Work", 8],
        ["Everyday Computer Skills", 8],
        ["Wellbeing and Stress", 7],
      ],
    },
  ],
  [
    {
      name: "Compliance",
      look: "bg-[#00454e] text-white",
      courses: [
        ["Health and Safety at Work", 8],
        ["Data Protection (NDPA)", 8],
        ["Respect at Work", 8],
        ["Fraud, Theft and Cash Handling", 8],
        ["Road Safety: Drivers and Riders", 8],
        ["Payroll Compliance for HR", 8],
        ["Money Laundering: Spot It, Report It", 8],
        ["Food Hygiene", 7],
      ],
    },
    {
      name: "Managers",
      look: "bg-[#cfc4ff]",
      courses: [
        ["New Manager Essentials", 8],
        ["Hiring and Interviewing", 8],
        ["Discipline and Grievances", 8],
        ["Money Basics for Managers", 8],
        ["Onboarding New Starters", 7],
      ],
    },
  ],
];

/** Courses stacked like books. The longer the course, the wider its spine. */
export function CourseShelf() {
  return (
    <div className="split items-start">
      {SHELVES.map((column, i) => (
        <div key={i} className="flex min-w-0 flex-[1_1_min(480px,100%)] flex-col gap-10">
          {column.map((shelf) => (
            <div key={shelf.name}>
              <h3 className="h3 mb-3.5">{shelf.name}</h3>
              <ul>
                {shelf.courses.map(([title, lessons], n) => (
                  <li
                    key={title}
                    id={courseId(title)}
                    data-point
                    className={`mb-[3px] flex min-h-[52px] items-center justify-between gap-5 rounded-[5px] px-5 py-1.5 text-[17px] leading-tight font-semibold max-[520px]:!ml-0 max-[520px]:!w-full max-[520px]:px-4 max-[520px]:text-[16px] ${shelf.look}`}
                    style={{ width: `${52 + lessons * 3.4}%`, marginLeft: `${(n * 37) % 4}%` }}
                  >
                    <span>{title}</span>
                    <span className="whitespace-nowrap text-[16px] font-normal">
                      {lessons} lessons
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
