import type { Entry } from "../blog.ts";
import {
  CONSTITUTION,
  COURT_TRENDS,
  DATA_PROTECTION_ACT,
  DISABILITY_ACT,
  HIV_ACT,
  LABOUR_ACT,
  PWC_TAX,
  range,
} from "./shared.ts";

export const PEOPLE: Entry[] = [
  {
    slug: "best-hr-software-nigeria",
    title: "Best HR software in Nigeria in 2027: eight compared, with prices",
    description:
      "Eight HR and payroll systems for Nigerian companies in 2027: who each one suits, what its website says it costs, and what to ask before you pay.",
    answer:
      "There’s no single best one. Look at CentaHR for shifts, pay and training together, BizEdge for a low price in naira, SeamlessHR for detailed appraisals and Workpay for several countries. We make CentaHR, so test any of them with your own payslips.",
    published: "2026-12-28",
    cover: {
      fact: "8 systems",
      caption: "compared, and one of them is ours",
      marks: { squares: 8, columns: 4, filled: [1] },
    },
    product: {
      key: "pay",
      text: "CentaHR’s trial is 21 days with every module switched on, so you can run last month’s payroll and check our sums.",
    },
    sources: [
      ["BizEdge, plans", "https://bizedgeapp.com/pricing"],
      ["NotchHR, plans", "https://notchhr.io/pricing/"],
      ["PaidHR, plans", "https://www.paidhr.com/pricing"],
      ["PaidHR, home page", "https://www.paidhr.com/"],
      ["SeamlessHR, plans", "https://seamlesshr.com/pricing/"],
      ["SeamlessHR, home page", "https://seamlesshr.com/"],
      ["SoftSUITE, plans", "https://www.softsuite.com/pricing"],
      ["SoftSUITE, home page", "https://www.softsuite.com/"],
      ["Talstack, plans", "https://www.talstack.com/pricing"],
      ["Workpay, plans", "https://www.myworkpay.com/pricing"],
      ["Workpay, home page", "https://www.myworkpay.com/"],
    ],
  },
  {
    slug: "anti-money-laundering-training-nigeria",
    title: "Anti-money laundering training in Nigeria: who has to do it",
    description:
      "SCUML training requirements in plain English: which businesses are covered, the yearly training rule, what it must include, the 31 March deadline and fines.",
    answer:
      "If you run a hotel, supermarket, car dealership, estate agency, law or accounting firm, or another business on SCUML’s list, every employee needs training at least once a year. You also send your training programme to SCUML by 31 March.",
    published: "2026-12-28",
    cover: {
      fact: "Once a year",
      caption: "for every employee, at least",
      marks: { squares: 12, columns: 6, filled: [3] },
    },
    product: {
      key: "learning",
      text: "CentaHR has a money laundering course written for these businesses. Assign it to everyone, and see who has finished and who’s late.",
    },
    sources: [
      ["EFCC Regulations 2024 for businesses and professions outside banking (S.I. 39)", "https://scuml.efcc.gov.ng/wp-content/uploads/2024/11/EFCC-SCUML-Anti-Money-Regulation.pdf"],
      ["Money Laundering (Prevention and Prohibition) Act 2022", "https://scuml.efcc.gov.ng/wp-content/uploads/2022/05/MONEY-LAUNDERING-publication.pdf"],
      ["SCUML, laws and regulations", "https://scuml.efcc.gov.ng/laws-regulations/"],
      ["SCUML, frequently asked questions", "https://scuml.efcc.gov.ng/faqs/"],
    ],
  },
  {
    slug: "kpi-examples-for-employees",
    title: "KPI examples for employees, by job",
    searchTitle: "KPI examples for employees, by job, with targets",
    description:
      "KPI examples for sales, shops, hotels, drivers, accounts, HR and more, each with a target to start from, plus a template and the mistakes to avoid.",
    answer:
      "A good KPI is a number the person can change, that you already record, with a target and a date. Give each person two or three. For a cashier, that could be days the till balanced. For an accounts officer, money owed for more than 60 days.",
    published: "2026-12-28",
    cover: {
      fact: "2 or 3",
      caption: "KPIs for each person is enough",
      marks: { squares: 10, columns: 5, filled: [1, 2, 3] },
    },
    product: {
      key: "growth",
      text: "In CentaHR each KPI has a starting figure, a target and a status, so you can see who’s on track before the appraisal.",
    },
    sources: [],
  },
  {
    slug: "hr-software-nigeria",
    title: "How to choose HR software in Nigeria, with a checklist to copy",
    description:
      "What HR software costs for 5, 20, 50 and 100 people, how to test it with your own payroll, ten questions to ask, and six companies to compare.",
    answer:
      "Put three of last month’s payslips through a trial and compare every line with what you paid. Then get the monthly price for your team in writing, including any minimum bill, and watch three of your staff use it on their own phones. If all three go well, you’ve found it.",
    published: "2026-12-22",
    updated: "2026-12-28",
    cover: {
      fact: "₦4,000 each",
      caption: "for a team of five, on a ₦20,000 minimum bill",
      marks: { bars: [4_000, 2_000, 1_500, 1_500] },
    },
    product: {
      key: "pay",
      text: "CentaHR’s trial is 21 days with every module switched on, so you can run last month’s payroll and check our sums.",
    },
    sources: [
      DATA_PROTECTION_ACT,
      PWC_TAX,
      ["NotchHR, plans", "https://notchhr.io/pricing/"],
      ["PaidHR, plans", "https://www.paidhr.com/pricing"],
      ["SeamlessHR, plans", "https://seamlesshr.com/pricing/"],
      ["SoftSUITE, plans", "https://www.softsuite.com/pricing"],
      ["Workpay, plans", "https://www.myworkpay.com/pricing"],
    ],
  },
  {
    slug: "termination-of-employment-nigeria",
    title: "Termination of employment in Nigeria: notice, reasons and a sample letter",
    searchTitle: "Termination of employment in Nigeria, with a sample letter",
    description:
      "The notice the Labour Act sets, whether you need a reason, when you can’t end a job, and a termination letter you can copy.",
    answer:
      "Follow the contract. If it’s silent, the Labour Act’s notice runs from one day to one month, depending on service, or you can pay instead. You don’t have to state a reason, but if you give one you must be able to prove it.",
    published: "2026-12-21",
    cover: {
      fact: "1 month",
      caption: "is the least notice after five years",
      marks: { bars: [1, 7, 14, 30] },
    },
    product: {
      key: "people",
      text: "CentaHR keeps each person’s job history, start date and leave balance together, so you have the facts before you write the letter.",
    },
    sources: [
      LABOUR_ACT,
      COURT_TRENDS,
      HIV_ACT,
      DISABILITY_ACT,
      CONSTITUTION,
    ],
  },
  {
    slug: "query-letter-sample",
    title: "Query letter sample, and how to run a fair disciplinary process",
    description:
      "A query letter and a first written warning you can copy, the eight steps of a fair process in Nigeria, and what never to do.",
    answer:
      "A query letter says what happened, when and where, attaches the evidence, gives at least 48 hours to reply, and makes clear nothing’s been decided. After the reply, hold a meeting if you need one, then give the outcome in writing with a chance to appeal.",
    published: "2026-12-21",
    cover: {
      fact: "48 hours",
      caption: "to reply, at the very least",
      marks: { squares: 48, columns: 12, filled: range(1, 48) },
    },
    product: {
      key: "learning",
      text: "CentaHR comes with a course on discipline and grievances for managers. Six-minute lessons, with questions at the end of each one.",
    },
    sources: [
      CONSTITUTION,
      COURT_TRENDS,
      LABOUR_ACT,
    ],
  },
  {
    slug: "probation-period-nigeria",
    title: "Probation period in Nigeria: how long, what notice, and how to confirm",
    searchTitle: "Probation period in Nigeria: how long, and what notice",
    description:
      "What the National Industrial Court said about extending probation, the notice that still applies, and a timetable that gets you to a fair decision.",
    answer:
      "The law doesn’t set a length for probation, so your contract does. When it ends, make a decision. In 2024 the National Industrial Court said there’s no room to extend probation past what was agreed, and that someone kept on is confirmed.",
    published: "2026-12-21",
    cover: {
      fact: "₦500,000",
      caption: "awarded for a six-month probation that kept going",
      marks: { squares: 18, columns: 6, filled: range(1, 6) },
    },
    product: {
      key: "people",
      text: "CentaHR reminds the line manager 14 days and 3 days before a probation ends, takes their recommendation and sends it to HR to approve.",
    },
    sources: [
      [
        "Mondaq, analysis of Nwanguma v Artee Industries Limited",
        "https://www.mondaq.com/nigeria/employment-litigation-tribunals/1617430/extension-of-probation-period-analysis-of-ann-chiamaka-nwanguma-v-artee-industries-ltds-case",
      ],
      [
        "BusinessDay, the law governing probation in Nigeria",
        "https://businessday.ng/news/legal-business/article/the-trusted-advisors-legal-digest-the-law-governing-probation-period-of-employees-in-nigeria/",
      ],
      LABOUR_ACT,
    ],
  },
  {
    slug: "performance-appraisal-questions",
    title: "Performance appraisal questions, comments and a one-page form",
    description:
      "Questions to ask before an appraisal, vague comments rewritten so they help, a one-page form to copy, and a plan for the hour.",
    answer:
      "Ask people about their year before you tell them about it: what they’re proud of, what took too long, what got in the way. Then give comments that name what you saw and what it led to. Keep the form to a page, and pay out of the meeting.",
    published: "2026-12-21",
    cover: {
      fact: "An hour",
      caption: "in private, with the phones away",
      marks: { bars: [20, 15, 10, 15] },
    },
    product: {
      key: "growth",
      text: "CentaHR keeps goals, feedback and shoutouts all year, and puts them beside the form when it’s time to write the appraisal.",
    },
    sources: [],
  },
  {
    slug: "redundancy-nigeria",
    title: "Redundancy in Nigeria: the steps, the pay and a sample letter",
    description:
      "What the Labour Act says about redundancy, how “last in, first out” works, how much to pay, a six-week timetable and a letter.",
    answer:
      "Section 20 of the Labour Act says to tell the union or workers’ representative, use “last in, first out” with an eye to skill and reliability, and do your best to negotiate redundancy pay. No law sets the amount.",
    published: "2026-12-21",
    cover: {
      fact: "Last in",
      caption: "is first out, once skill has been weighed",
      marks: { squares: 8, columns: 8, filled: [8] },
    },
    product: {
      key: "people",
      text: "Start dates, roles, appraisals and leave balances are all in CentaHR, so you can make a fair list and show how you made it.",
    },
    sources: [
      LABOUR_ACT,
      [
        "Aelex, on redundancy under Nigerian labour law",
        "https://aelex.com/wp-content/uploads/2023/06/REDUNDANCY-PROCEDURE-UNDER-NIGERIAN-LABOUR-LAW-2.pdf",
      ],
      [
        "Mondaq, questions about redundancy in Nigeria",
        "https://www.mondaq.com/nigeria/redundancylayoff/1289468/frequently-asked-questions-on-redundancy-in-nigerian-employment",
      ],
      PWC_TAX,
    ],
  },
  {
    slug: "whatsapp-groups-at-work",
    title: "WhatsApp groups at work: rules to copy, and when to move on",
    description:
      "Rules for work WhatsApp groups your team will accept, which groups to keep, what the law says about numbers, and how to switch.",
    answer:
      "Keep messages to working hours, have one group for each job, never correct anyone in public, and remove leavers the same day. A phone number is personal data, so ask before you add someone. Once you lose track of who’s in which group, move to a work chat.",
    published: "2026-12-21",
    cover: {
      fact: "14 groups",
      caption: "for 40 people, when four would do",
      marks: { squares: 14, columns: 7, filled: range(1, 4) },
    },
    product: {
      key: "culture",
      text: "CentaHR has private work chat and a company feed in every plan. Nobody shares their number, and leavers lose access the day they go.",
    },
    sources: [
      DATA_PROTECTION_ACT,
      [
        "TVC News, on the Lafarge Africa judgment of February 2026",
        "https://www.tvcnews.tv/court-fines-lafarge-n2m-for-using-ex-employees-name-details-online-after-dismissal",
      ],
    ],
  },
  {
    slug: "one-to-one-meeting-questions",
    title: "One-to-one meetings: questions to ask, and a 30-minute agenda",
    description:
      "Fourteen one-to-one questions for managers, an agenda for half an hour, how to give feedback, and what to do with a big team.",
    answer:
      "Meet each person for 30 minutes every two weeks. Let them go first, ask two or three open questions such as “What’s taking more time than it should?”, and end with one thing each of you will do. It’s their time, not a progress report.",
    published: "2026-12-21",
    cover: {
      fact: "30 minutes",
      caption: "every two weeks, on the same day",
      marks: { squares: 14, columns: 7, filled: [4] },
    },
    product: {
      key: "growth",
      text: "Either of you can add to the agenda in CentaHR. Shared notes stay with the meeting, and private ones stay with you.",
    },
    sources: [],
  },
  {
    slug: "sexual-harassment-policy-nigeria",
    title: "Sexual harassment policy for a Nigerian workplace, and how to act on it",
    searchTitle: "Sexual harassment policy sample for Nigerian workplaces",
    description:
      "A sexual harassment policy to copy, what Nigerian law says about employers who do nothing, and what to do when someone reports it.",
    answer:
      "Your policy should say what harassment is, name two people to report it to, promise a reply within a day and protect whoever speaks up. Then act on it. In 2013 the National Industrial Court held companies liable for their “inaction and silence”.",
    published: "2026-12-21",
    cover: {
      fact: "Same day",
      caption: "is when you act on a complaint",
      marks: { squares: 5, columns: 5, filled: [1] },
    },
    product: {
      key: "learning",
      text: "CentaHR comes with a course on respect at work. Give it to the whole company, add your two names, and see who’s finished it.",
    },
    sources: [
      [
        "Templars, on sexual harassment and employers’ responsibilities",
        "https://www.templars-law.com/app/uploads/2023/06/Sexual-Harassment-in-the-Workplace-Employer-Responsibilities.pdf",
      ],
      COURT_TRENDS,
      CONSTITUTION,
    ],
  },
  {
    slug: "employee-recognition-examples",
    title: "Employee recognition: how to say well done, with ten examples",
    description:
      "A one-line formula for praise, where to say it, how to be fair about it, and ten shoutouts you can borrow.",
    answer:
      "Say what the person did and what it changed, while it’s still fresh. Thank someone different each week, and find out whether they’d like it in front of everyone or just from you.",
    published: "2026-12-21",
    cover: {
      fact: "1 a week",
      caption: "is enough to make it a habit",
      marks: { squares: 20, columns: 5, filled: [4, 6, 13, 20] },
    },
    product: {
      key: "culture",
      text: "Shoutouts, a company feed and team chat are in every CentaHR plan, and the praise turns up again when it’s time for appraisals.",
    },
    sources: [],
  },
];
