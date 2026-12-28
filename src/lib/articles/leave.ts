import type { Entry } from "../blog.ts";
import {
  CONSTITUTION,
  COMPENSATION_ACT,
  DATA_PROTECTION_ACT,
  DISABILITY_ACT,
  HIV_ACT,
  LABOUR_ACT,
  PWC_INCOME,
  range,
} from "./shared.ts";

export const LEAVE: Entry[] = [
  {
    slug: "election-day-nigeria-employers",
    title: "Election days 2027: what employers in Nigeria should plan for",
    description:
      "Is election day a public holiday in Nigeria? What to plan for 16 January and 6 February 2027: opening hours, staff who travel to vote, pay and movement.",
    answer:
      "Nigeria votes on Saturday 16 January and Saturday 6 February 2027. Neither day is automatically a public holiday, but police have stopped vehicles until 6pm at past elections. If you open on Saturdays, plan to close or open late, and tell staff now.",
    published: "2026-12-28",
    cover: {
      fact: "16 January",
      caption: "and 6 February, both Saturdays",
      marks: { squares: 31, columns: 7, filled: [16], skip: 4 },
    },
    product: {
      key: "time",
      text: "In CentaHR you can change the rota for both Saturdays, block the dates you can’t spare anyone, and send one announcement to every branch.",
    },
    sources: [
      ["INEC, election calendar", "https://inecnigeria.org/elections/calendar"],
      ["Electoral Act 2026", "https://placng.org/i/wp-content/uploads/2026/03/ElectoralAct2026.pdf"],
      ["ThisDay, on the 2023 election movement order", "https://www.thisdaylive.com/2023/02/23/polls-dont-test-our-resolve-ig-warns-mischief-makers-orders-movement-restriction-on-election-day/"],
      LABOUR_ACT,
    ],
  },
  {
    slug: "ramadan-working-hours-nigeria",
    title: "Ramadan at work in Nigeria: hours, breaks and shifts",
    description:
      "Ramadan working hours in Nigeria for 2027: what the law says about breaks, changes that help people who fast, a fair shift rota, and a message to send.",
    answer:
      "Ramadan 2027 is expected from around Monday 8 February. We found no law that sets shorter hours for private companies, so agree changes with your team: an earlier start, hard work in the morning, a break at sunset, and the same choice for everyone.",
    published: "2026-12-28",
    cover: {
      fact: "8 February",
      caption: "when Ramadan is expected to begin",
      marks: { squares: 28, columns: 7, filled: range(8, 28) },
    },
    product: {
      key: "time",
      text: "In CentaHR you can add shifts for the month, plan the rota weeks ahead, and people see their new times on their phones.",
    },
    sources: [
      LABOUR_ACT,
      CONSTITUTION,
      ["Wego, expected Ramadan dates in Nigeria", "https://blog.wego.com/ramadan-in-nigeria/"],
      ["TheStar, on Jigawa’s Ramadan hours in 2026", "https://www.thestar.ng/ramadan-jigawa-approves-shorter-working-hours-for-workers/"],
    ],
  },
  {
    slug: "maternity-leave-nigeria",
    title: "Maternity leave in Nigeria: how many weeks, and how much pay",
    description:
      "What the Labour Act gives mothers, what employers have to pay, the protection from dismissal, and a letter and plan to copy.",
    answer:
      "Maternity leave in Nigeria is 12 weeks: six before the birth and six after. After six months’ service you pay at least half her wages for it, and many employers pay in full. You can’t give her notice while she’s away.",
    published: "2026-12-21",
    cover: {
      fact: "12 weeks",
      caption: "six before the birth and six after",
      marks: { squares: 12, columns: 6, filled: range(7, 12) },
    },
    product: {
      key: "time",
      text: "Set up maternity leave once in CentaHR, with its own number of days. It shows on the team’s calendar, so cover gets planned early.",
    },
    sources: [
      LABOUR_ACT,
      [
        "Employer’s guide to the protection of pregnant workers in Nigeria",
        "https://a.storyblok.com/f/302089/x/d625f173de/employers-guide-to-the-legal-framework-for-the-protection-of-pregnant-workers-in-nigeria.pdf",
      ],
      [
        "WageIndicator, on maternity and work in Nigeria",
        "https://wageindicator.org/en-ng/work-in-nigeria/labour-law/maternity-and-work",
      ],
      [
        "BusinessDay, on maternity leave under the 2021 Public Service Rules",
        "https://businessday.ng/opinion/article/more-time-but-not-yet-justice-nigerias-maternity-leave-reform-still-falls-short/",
      ],
    ],
  },
  {
    slug: "annual-leave-nigeria",
    title: "Annual leave in Nigeria: how many days the law gives",
    description:
      "Annual, sick and maternity leave under the Labour Act, who the Act covers, and four rules that catch employers out.",
    answer:
      "The Labour Act’s minimum is six working days of paid holiday after a year’s service, up to 12 working days of paid sick leave a year, and maternity leave from six weeks before the birth to six weeks after it. Your contracts can give more.",
    published: "2026-12-21",
    cover: {
      fact: "6 days",
      caption: "of paid holiday is the legal minimum",
      marks: { squares: 24, columns: 6, filled: range(1, 6) },
    },
    product: {
      key: "time",
      text: "Set up each type of leave once in CentaHR. People ask from their phones, their manager approves, and the balance looks after itself.",
    },
    sources: [LABOUR_ACT],
  },
  {
    slug: "public-holidays-nigeria-2027",
    title: "Nigeria’s 2027 public holidays, and how to plan leave around them",
    searchTitle: "Public holidays in Nigeria 2027: every date",
    description:
      "Every date, the four that land on a weekend, what the law says about a day in lieu, and how to settle the year’s leave in January.",
    answer:
      "Eight of 2027’s holidays have dates we already know, and four of them fall on a weekend. The law doesn’t give a weekday in return, but the government can declare one. Eid and Maulud depend on the moon.",
    published: "2026-12-21",
    cover: {
      fact: "4 of 8",
      caption: "known holidays fall on a weekend in 2027",
      marks: { squares: 8, columns: 4, filled: [4, 5, 7, 8] },
    },
    product: {
      key: "time",
      text: "CentaHR’s calendar shows leave, public holidays and the days you’ve blocked, so you can see who’s off before you approve anything.",
    },
    sources: [
      ["Public Holidays Act 1979", "https://placng.org/lawsofnigeria/print.php?sn=467"],
      [
        "Office Holidays, Nigeria 2027",
        "https://www.officeholidays.com/countries/nigeria/2027",
      ],
      [
        "Nairametrics, on Monday 3 May 2021 being declared a holiday",
        "https://nairametrics.com/2021/04/29/fg-declares-monday-may-3-2021-public-holiday/",
      ],
    ],
  },
  {
    slug: "leave-policy-template-nigeria",
    title: "Leave policy template for companies in Nigeria",
    description:
      "A one-page leave policy to copy, covering annual, sick, maternity, paternity and compassionate leave, with notes on what the law requires.",
    answer:
      "A leave policy should say how many days people get, how to ask, which dates are blocked, what carries over and what happens when someone leaves. Copy the one below and change the numbers. The legal minimum for annual leave is six working days.",
    published: "2026-12-21",
    cover: {
      fact: "15 days",
      caption: "of annual leave is a good place to start",
      marks: { squares: 20, columns: 5, filled: range(1, 15) },
    },
    product: {
      key: "time",
      text: "Turn this policy into settings in CentaHR: days, carry-over, blocked dates and who approves. The balances then look after themselves.",
    },
    sources: [
      LABOUR_ACT,
      PWC_INCOME,
    ],
  },
  {
    slug: "sick-leave-nigeria",
    title: "Sick leave in Nigeria: how many days, what pay, and what proof",
    description:
      "The 12 days the Labour Act gives, when to ask for a certificate, what to do when the days run out, and a sick leave policy to copy.",
    answer:
      "Under the Labour Act, a worker gets up to 12 working days of paid sick leave in a calendar year, with a certificate from a registered medical practitioner. When the days run out, look at unpaid leave or lighter work before you think about ending the job.",
    published: "2026-12-21",
    cover: {
      fact: "12 days",
      caption: "of paid sickness a year, with a certificate",
      marks: { squares: 36, columns: 12, filled: range(1, 12) },
    },
    product: {
      key: "time",
      text: "People record sick leave from their phone, their balance updates, and you can see patterns across the year in one report.",
    },
    sources: [
      LABOUR_ACT,
      DATA_PROTECTION_ACT,
      DISABILITY_ACT,
      HIV_ACT,
      COMPENSATION_ACT,
    ],
  },
  {
    slug: "working-hours-overtime-nigeria",
    title: "Working hours and overtime in Nigeria: what the Labour Act says",
    description:
      "Is there a legal limit on hours? Is overtime time and a half? The rules on breaks and days off, and how to calculate overtime pay.",
    answer:
      "The Labour Act sets no maximum week and no overtime rate. Normal hours are what you agree, and anything over them is overtime. It does give people an hour’s rest in a day of six hours or more, and 24 hours off in every seven days.",
    published: "2026-12-21",
    cover: {
      fact: "1 hour",
      caption: "of rest in any day of six hours or more",
      marks: { squares: 9, columns: 9, filled: [5] },
    },
    product: {
      key: "time",
      text: "Staff clock in on their phones, CentaHR measures lateness and overtime against each person’s shift, and the hours are there on payday.",
    },
    sources: [
      LABOUR_ACT,
      [
        "WageIndicator, on working time in Nigeria",
        "https://wageindicator.org/en-ng/work-in-nigeria/labour-law/compensation-and-working-time",
      ],
      [
        "Public Holidays Act 1979",
        "https://placng.org/lawsofnigeria/print.php?sn=467",
      ],
    ],
  },
  {
    slug: "paternity-leave-nigeria",
    title: "Paternity leave in Nigeria: what the law says, and a policy to copy",
    searchTitle: "Paternity leave in Nigeria: the law, and a policy to copy",
    description:
      "Private companies in Nigeria don’t have to give paternity leave. What civil servants get, how many days to offer, and a policy to copy.",
    answer:
      "No law gives fathers in private companies paternity leave. Federal civil servants get 14 working days, once every two years, for up to four children. Ten working days on full pay is a good policy for most companies.",
    published: "2026-12-21",
    cover: {
      fact: "0 days",
      caption: "is what the law gives fathers in private companies",
      marks: { squares: 10, columns: 5, filled: [] },
    },
    product: {
      key: "time",
      text: "Add paternity leave to CentaHR as its own type, with your number of days, and it stays separate from annual leave.",
    },
    sources: [
      [
        "WageIndicator, on family responsibilities in Nigeria",
        "https://wageindicator.org/en-ng/work-in-nigeria/labour-law/family-responsibilities",
      ],
      [
        "Nairametrics, on paternity leave for public servants",
        "https://nairametrics.com/2021/09/29/fg-approves-14-days-paternity-leave-for-public-servants/",
      ],
      LABOUR_ACT,
    ],
  },
  {
    slug: "absconding-from-work-nigeria",
    title: "Absconding from work: what to do when an employee stops coming",
    description:
      "A day-by-day plan for when someone disappears from work in Nigeria, two letters to send, and what the courts have said about it.",
    answer:
      "No Nigerian law says how many days’ absence ends a job, so your contract or handbook has to. Call them and their emergency contact, write twice with a date to reply by, and only then decide. Keep a record of each step.",
    published: "2026-12-21",
    cover: {
      fact: "Day 3",
      caption: "is when the first letter goes out",
      marks: { squares: 10, columns: 5, filled: [3, 7] },
    },
    product: {
      key: "time",
      text: "CentaHR shows who hasn’t clocked in today, person by person, and keeps everyone’s emergency contact on their record.",
    },
    sources: [
      [
        "Perchstone & Graeys, on a 2021 decision about abandoning a job",
        "https://perchstoneandgraeys.com/wp-content/uploads/2025/06/Employment-Law-Newsletter-SEPT.-2021.pdf",
      ],
      [
        "TheNigeriaLawyer, on a manager who left without giving notice",
        "https://thenigerialawyer.com/employee-cannot-abandon-job-without-notice-court-orders-indian-national-to-pay-employer-42000-%E2%82%A6500000/",
      ],
      LABOUR_ACT,
    ],
  },
  {
    slug: "nsitf-nigeria",
    title: "NSITF in Nigeria: the 1% contribution, and injuries at work",
    description:
      "What NSITF covers, who has to pay the 1%, how to register, and what to do and report when someone is hurt at work.",
    answer:
      "NSITF is insurance for people hurt or made ill by their work. Every employer pays 1% of monthly payroll, and it can’t come out of anyone’s salary. If someone’s injured, report it within seven days. Report a death immediately.",
    published: "2026-12-21",
    cover: {
      fact: "7 days",
      caption: "to report an injury at work",
      marks: { squares: 14, columns: 7, filled: range(1, 7) },
    },
    product: {
      key: "pay",
      text: "CentaHR shows your total payroll for each month, so working out the 1% takes one line, and it keeps each person’s emergency contact to hand.",
    },
    sources: [
      COMPENSATION_ACT,
      [
        "Legit.ng, a guide to NSITF registration and payment",
        "https://www.legit.ng/ask-legit/guides/1681415-confused-nsitf-s-a-simple-guide-registration-payment-certificates",
      ],
      LABOUR_ACT,
    ],
  },
];
