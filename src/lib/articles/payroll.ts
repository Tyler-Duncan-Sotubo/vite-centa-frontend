import type { Entry } from "../blog.ts";
import {
  COMPENSATION_ACT,
  JRB_GUIDELINES,
  LABOUR_ACT,
  MINIMUM_WAGE,
  NHF_CHANGE,
  PENCOM_FAQ,
  PENSION_ACT,
  PWC_DEDUCTIONS,
  PWC_INCOME,
  PWC_TAX,
  TAX_ADMINISTRATION_ACT,
  range,
} from "./shared.ts";

export const PAYROLL: Entry[] = [
  {
    slug: "paye-annual-return-nigeria",
    title: "PAYE annual return in Nigeria: how to file for 2026",
    description:
      "How employers file the PAYE annual return for 2026: the 31 January deadline, what goes in it for each person, how to match your numbers, and late penalties.",
    answer:
      "Every employer files a yearly PAYE return by 31 January, showing each person’s gross pay, deductions, net pay and tax for the year before. In 2027 that’s a Sunday, so file by Friday 29 January, with each state where your staff live.",
    published: "2026-12-28",
    cover: {
      fact: "31 January",
      caption: "is a Sunday, so file by the 29th",
      marks: { squares: 31, columns: 7, filled: [29, 31], skip: 4 },
    },
    product: {
      key: "pay",
      text: "CentaHR keeps a PAYE file for every month you’ve paid, a year to date report for each person, and a list of who’s missing a tax number.",
    },
    sources: [
      TAX_ADMINISTRATION_ACT,
      ["Premium Times, on how Lagos wants annual returns filed", "https://www.premiumtimesng.com/business/business-news/849956-lirs-demands-31-january-deadline-for-employers-annual-tax-returns-filing.html"],
      ["Peoples Gazette, on the 2026 extension in Lagos", "https://gazettengr.com/lirs-extends-deadline-for-employers-to-file-annual-tax-returns-to-february-7/"],
      PWC_INCOME,
    ],
  },
  {
    slug: "salary-increase-letter-nigeria",
    title: "Salary increase letter, and how to run a pay review",
    searchTitle: "Salary increase letter sample, and how to run a pay review",
    description:
      "A salary increment letter sample to copy, one for when the answer is no, and a simple way to run a fair pay review, with what a rise really costs you.",
    answer:
      "Say how much, from when, why, how the new pay is split, and that the rest of the contract stays the same. Give it to the person before payday, and within a month of the change. A ₦20,000 rise costs you about ₦21,900 with pension and NSITF.",
    published: "2026-12-28",
    cover: {
      fact: "₦21,900",
      caption: "what a ₦20,000 rise costs you a month",
      marks: { bars: [200, 220] },
    },
    product: {
      key: "pay",
      text: "In CentaHR you set the new salary and the date it starts, and the next payroll uses it. The variance report shows what changed since last month.",
    },
    sources: [
      LABOUR_ACT,
      PENSION_ACT,
      COMPENSATION_ACT,
      ["ThisDay, on the 2027 minimum wage review", "https://www.thisdaylive.com/2026/10/16/minimum-wage-review-due-in-june-2027-fg-tells-labour/"],
    ],
  },
  {
    slug: "paye-calculation-nigeria",
    title: "PAYE in Nigeria 2026: the tax bands, with five salaries worked out",
    searchTitle: "PAYE in Nigeria 2026: tax bands and how to calculate it",
    description:
      "The six tax bands, what comes off pay before tax, rent relief, and the PAYE on salaries from ₦70,000 to ₦1 million a month.",
    answer:
      "The first ₦800,000 someone earns in a year is tax free. Above that, each slice of pay has its own rate, from 15% up to 25%. Pension, NHF and rent relief come off before the tax is worked out.",
    published: "2026-12-21",
    cover: {
      fact: "₦800,000",
      caption: "a year before any tax",
      marks: { bars: [0, 15, 18, 21, 23, 25] },
    },
    product: {
      key: "pay",
      text: "CentaHR works out PAYE, pension and NHF for each person under the Nigeria Tax Act 2025, and shows you every deduction before you approve the run.",
    },
    sources: [
      [
        "PwC, taxes on personal income in Nigeria",
        "https://taxsummaries.pwc.com/nigeria/individual/taxes-on-personal-income",
      ],
      [
        "PwC, deductions from personal income in Nigeria",
        "https://taxsummaries.pwc.com/nigeria/individual/deductions",
      ],
      [
        "Forvis Mazars, on rent relief under the Nigeria Tax Act 2025",
        "https://www.forvismazars.com/ng/en/services/tax/nigeria-s-tax-reform-in-focus/rent-relief-allowance-under-2025-nigeria-tax-act",
      ],
      JRB_GUIDELINES,
      TAX_ADMINISTRATION_ACT,
      NHF_CHANGE,
    ],
  },
  {
    slug: "minimum-wage-nigeria",
    title: "Minimum wage in Nigeria 2026: who has to pay ₦70,000",
    description:
      "Nigeria’s national minimum wage is ₦70,000 a month. Who has to pay it, who’s left out, the take-home pay, and when it’s due to change.",
    answer:
      "The national minimum wage is ₦70,000 a month before deductions. Private employers have to pay it if they have 25 staff or more. Someone earning it pays no income tax, though pension still comes off. The next review is due in 2027.",
    published: "2026-12-21",
    cover: {
      fact: "₦70,000",
      caption: "a month, up from ₦30,000",
      marks: { bars: [30, 70] },
    },
    product: {
      key: "pay",
      text: "CentaHR shows every salary in one list, with what each person takes home and what they cost you, so you can see who a new minimum wage would affect.",
    },
    sources: [
      MINIMUM_WAGE,
      [
        "National Minimum Wage (Amendment) Bill 2024, as passed",
        "https://placng.org/i/wp-content/uploads/2024/07/National-Minimum-Wage-Amendment-Bill-2024.pdf",
      ],
      PWC_TAX,
      LABOUR_ACT,
    ],
  },
  {
    slug: "pension-contribution-nigeria",
    title: "Pension contribution in Nigeria: rates and rules for employers",
    description:
      "How the 18% is shared, what it’s worked out on, how many staff make it compulsory, how to register, and what paying late costs.",
    answer:
      "Pension is at least 18% of basic, housing and transport: 8% from the employee and 10% from you. The regulator says it’s compulsory from three staff. Pay it within seven working days of paying salaries, or it costs at least 2% a month.",
    published: "2026-12-21",
    cover: {
      fact: "18%",
      caption: "8% from them and 10% from you",
      marks: { bars: [8, 10] },
    },
    product: {
      key: "pay",
      text: "CentaHR works out both shares for each person on every run, and gives you a pension file with the PINs and amounts to pay from.",
    },
    sources: [
      PENSION_ACT,
      PENCOM_FAQ,
      [
        "KPMG, on the Pension Contribution Remittance System",
        "https://kpmg.com/ng/en/insights/2025/04/national-pension-commission-introduces-new-pension-contribution-remittance-system.html",
      ],
    ],
  },
  {
    slug: "final-entitlement-nigeria",
    title: "Final entitlement in Nigeria: how to calculate a leaver’s last pay",
    searchTitle: "How to calculate final entitlement in Nigeria",
    description:
      "What a leaver is owed, whether gratuity is compulsory, the tax on it, and one person’s final pay worked out line by line.",
    answer:
      "A leaver is owed salary to their last day, holiday they’ve earned and not taken, and pay instead of notice if you ended the job without it. Gratuity is only due if your contract or policy promises it. Wages are due by the end of the notice.",
    published: "2026-12-21",
    cover: {
      fact: "11 of 21",
      caption: "working days’ pay for someone who leaves on the 15th",
      marks: { squares: 21, columns: 7, filled: range(1, 11) },
    },
    product: {
      key: "people",
      text: "CentaHR gives each leaver a checklist with the items to hand back, and switches off their sign-in when they go.",
    },
    sources: [
      LABOUR_ACT,
      PWC_TAX,
      PWC_INCOME,
      PENCOM_FAQ,
      TAX_ADMINISTRATION_ACT,
    ],
  },
  {
    slug: "salary-structure-nigeria",
    title: "Salary structure in Nigeria: basic, housing and transport explained",
    searchTitle: "Salary structure in Nigeria: basic, housing and transport",
    description:
      "How to split a salary into basic, housing, transport and other allowances, with two versions of ₦300,000 compared line by line.",
    answer:
      "The law doesn’t say how to split a salary, but the split decides the pension. Pension is worked out on at least basic, housing and transport together. A common structure is half basic, a quarter housing and a tenth transport.",
    published: "2026-12-21",
    cover: {
      fact: "85%",
      caption: "of pay counts for pension in a common split",
      marks: { bars: [50, 25, 10, 15] },
    },
    product: {
      key: "pay",
      text: "Put in one gross figure and CentaHR splits it into basic, housing, transport and other allowances, then works out the pension and tax.",
    },
    sources: [
      PENCOM_FAQ,
      PWC_INCOME,
      LABOUR_ACT,
      NHF_CHANGE,
    ],
  },
  {
    slug: "payroll-deadlines-nigeria",
    title: "PAYE, pension and payroll deadlines in Nigeria, on one page",
    description:
      "When PAYE, pension, NSITF, NHF and ITF are due, who has to pay them, and what being late costs. With January 2027 worked out day by day.",
    answer:
      "Every month: PAYE by the 10th of the next month, pension within seven working days of paying salaries, and NSITF. Every year: the PAYE return by 31 January and ITF by 1 April.",
    published: "2026-12-21",
    cover: {
      fact: "The 10th",
      caption: "is when last month’s PAYE is due",
      // January 2027, which starts on a Friday.
      marks: { squares: 31, columns: 7, filled: [10, 31], skip: 4 },
    },
    product: {
      key: "pay",
      text: "Every pay run in CentaHR adds up the PAYE, pension and NHF you have to send. Download the file, pay it from your bank, then mark it done.",
    },
    sources: [
      TAX_ADMINISTRATION_ACT,
      JRB_GUIDELINES,
      [
        "ThisDay, on pension deadlines and penalties under the Pension Reform Act 2014",
        "https://www.thisdaylive.com/2024/03/25/cps-pencom-empowers-employees-to-report-non-compliance/",
      ],
      PENCOM_FAQ,
      [
        "Mondaq, on the Industrial Training Fund (Amendment) Act 2011",
        "https://www.mondaq.com/nigeria/employee-rights-labour-relations/199880/what-you-should-know-and-do-about-the-industrial-training-fund-amendment-act-2011",
      ],
      [
        "Legit.ng, a guide to NSITF registration and payment",
        "https://www.legit.ng/ask-legit/guides/1681415-confused-nsitf-s-a-simple-guide-registration-payment-certificates",
      ],
      NHF_CHANGE,
    ],
  },
  {
    slug: "salary-deductions-nigeria",
    title: "Salary deductions in Nigeria: what an employer can and can’t take",
    searchTitle: "Salary deductions in Nigeria: what employers can take",
    description:
      "Fines, till shortages, damaged equipment, loans and overpayments: which deductions the Labour Act allows, and the one-third limit.",
    answer:
      "You can take off tax, pension, advances and money someone has agreed to repay. You can’t fine people. For loss or damage you need a labour officer’s written consent first. All the deductions in a month can’t pass a third of that month’s wages.",
    published: "2026-12-21",
    cover: {
      fact: "One third",
      caption: "of a month’s wages is the most you can take off",
      marks: { squares: 3, columns: 3, filled: [1] },
    },
    product: {
      key: "pay",
      text: "Deductions in CentaHR have names, and they’re listed on the payslip, so people can see what was taken and why.",
    },
    sources: [
      LABOUR_ACT,
      PWC_DEDUCTIONS,
    ],
  },
  {
    slug: "13th-month-salary-nigeria",
    title: "13th month salary in Nigeria: is it compulsory, and how is it taxed?",
    searchTitle: "13th month salary in Nigeria: is it compulsory? Is it taxed?",
    description:
      "No law makes a private employer pay a 13th month. When your own contract does, how bonuses are taxed, and a letter to send with one.",
    answer:
      "A 13th month salary isn’t compulsory in Nigeria, unless your contract or offer letter promises it. It’s taxed as pay at the person’s highest rate, so a ₦500,000 bonus for someone on ₦500,000 a month comes to ₦410,000 after tax.",
    published: "2026-12-21",
    cover: {
      fact: "13th month",
      caption: "isn’t compulsory, but it is taxed",
      marks: { squares: 13, columns: 7, filled: [13] },
    },
    product: {
      key: "pay",
      text: "Pay a bonus with the month’s salaries in CentaHR, or in a run of its own. Someone else can approve it first, and it’s on the payslip.",
    },
    sources: [
      PWC_INCOME,
      PWC_TAX,
      PENCOM_FAQ,
      LABOUR_ACT,
    ],
  },
  {
    slug: "salary-advance-nigeria",
    title: "Salary advance in Nigeria: the rules, and a policy you can copy",
    description:
      "The Labour Act’s four rules on salary advances, how to work out what someone can repay, and a policy and agreement to copy.",
    answer:
      "Under the Labour Act you can advance a worker up to one month’s wages, take it back over at least three months, and charge nothing for it. Keep all deductions, tax and pension included, under a third of the month’s pay.",
    published: "2026-12-21",
    cover: {
      fact: "3 months",
      caption: "is the soonest you can take it all back",
      marks: { bars: [40, 40, 40] },
    },
    product: {
      key: "pay",
      text: "Staff ask for an advance on their phone and you approve it. CentaHR takes each repayment from their pay and stops when it’s cleared.",
    },
    sources: [
      LABOUR_ACT,
    ],
  },
];
