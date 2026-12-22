import type { Entry } from "../blog.ts";
import {
  COMPENSATION_ACT,
  CONSTITUTION,
  DATA_PROTECTION_ACT,
  DISABILITY_ACT,
  HIV_ACT,
  LABOUR_ACT,
  MINIMUM_WAGE,
  PENCOM_FAQ,
  PWC_INCOME,
  TAX_ADMINISTRATION_ACT,
  range,
} from "./shared.ts";

export const HIRING: Entry[] = [
  {
    slug: "offer-letter-sample-nigeria",
    title: "Offer letter sample for Nigeria, and what to put in it",
    description:
      "An employment offer letter you can copy, the seven things it needs, and what to do if someone asks for more or you have to withdraw it.",
    answer:
      "An offer letter needs the job, the place, gross pay and how it’s split, start date, hours, probation, notice, what the offer depends on, and a date to reply by. One page is enough. The full contract can follow, within three months of the first day.",
    published: "2026-12-21",
    cover: {
      fact: "1 page",
      caption: "with seven things in it",
      marks: { squares: 7, columns: 7, filled: range(1, 7) },
    },
    product: {
      key: "hiring",
      text: "Save this letter as a template in CentaHR, fill in the name, pay and start date, and they sign it from their phone.",
    },
    sources: [
      LABOUR_ACT,
      HIV_ACT,
      PWC_INCOME,
    ],
  },
  {
    slug: "employment-contract-nigeria",
    title: "Employment contract in Nigeria: what the law says to put in it",
    description:
      "The eight things the Labour Act wants in writing, the notice each side has to give, and the clauses that save arguments later.",
    answer:
      "The Labour Act gives you three months from someone’s first day to put their terms in writing: who employs them, the job, pay, hours, holidays, sick pay and notice. A signed contract that covers all of it, with a copy for them, does the job.",
    published: "2026-12-21",
    cover: {
      fact: "3 months",
      caption: "is the longest you can wait to put terms in writing",
      marks: { squares: 12, columns: 6, filled: range(1, 3) },
    },
    product: {
      key: "hiring",
      text: "Write the offer once as a template in CentaHR, fill in the name, pay and start date, and they sign it from their phone.",
    },
    sources: [LABOUR_ACT, PENCOM_FAQ],
  },
  {
    slug: "interview-questions-for-employers",
    title: "Interview questions to ask candidates, with a scoresheet",
    description:
      "Twelve interview questions for employers, the ones to leave out under Nigerian law, a scoresheet to copy and a plan for 45 minutes.",
    answer:
      "Ask what people have done, not what they would do: “Tell me about a time something went wrong. What did you do?” Choose five or six questions, ask everyone the same ones, and score each answer straight afterwards. Leave out marriage, religion and age.",
    published: "2026-12-21",
    cover: {
      fact: "12",
      caption: "questions about what someone has really done",
      marks: { squares: 12, columns: 6, filled: range(1, 6) },
    },
    product: {
      key: "hiring",
      text: "Each interviewer fills in the same scorecard in CentaHR, so you compare what people said and not who you liked.",
    },
    sources: [
      CONSTITUTION,
      DISABILITY_ACT,
      HIV_ACT,
    ],
  },
  {
    slug: "guarantor-form-nigeria",
    title: "Guarantor form for employees in Nigeria, and how to check references",
    searchTitle: "Guarantor form for employees in Nigeria: a sample to copy",
    description:
      "When a guarantor form is worth having, what a court said about one that wasn’t clear, a form to copy, and six questions for a referee.",
    answer:
      "Nigerian law doesn’t ask for a guarantor. If you want one, the form has to say plainly that they could have to pay, how much and for how long. A reference isn’t a guarantee. For most jobs, two calls to past managers tell you more.",
    published: "2026-12-21",
    cover: {
      fact: "2 calls",
      caption: "tell you more than a signed form",
      marks: { squares: 2, columns: 2, filled: [1, 2] },
    },
    product: {
      key: "hiring",
      text: "Keep each candidate’s CV, messages and interview scores on one page in CentaHR, from the first application to the signed offer.",
    },
    sources: [
      [
        "TheNigeriaLawyer, on the Heritage Bank reference form",
        "https://thenigerialawyer.com/heritage-bank-employee-reference-form-does-not-amount-to-guarantee-or-indemnity-court-rules/",
      ],
      DATA_PROTECTION_ACT,
    ],
  },
  {
    slug: "onboarding-checklist",
    title: "Onboarding checklist: a new employee’s first week, day by day",
    description:
      "What to have ready before they arrive, a plan for each day, the paperwork that affects their first payslip, and the questions to ask on Friday.",
    answer:
      "Have their login, contract and first task ready before they arrive. Spend day one on people and safety, the middle of the week on one task at a time, and Friday on an honest talk about how it went.",
    published: "2026-12-21",
    cover: {
      fact: "5 days",
      caption: "from the front door to working alone",
      marks: { bars: [1, 2, 3, 4, 5] },
    },
    product: {
      key: "people",
      text: "Add someone to CentaHR with a name, an email and a start date. They get an invite, fill in their own details and see their first tasks on their phone.",
    },
    sources: [LABOUR_ACT, PENCOM_FAQ],
  },
  {
    slug: "hiring-first-employee-nigeria",
    title: "How to hire your first employee in Nigeria: a checklist",
    description:
      "What one person really costs, who to register with and when, the ten steps from job description to first payday, and what to skip.",
    answer:
      "Write down the job, interview, check references and get an offer letter signed. Then register for PAYE with their state’s tax authority and with the NSITF. Pension starts at three staff and ITF at five. Budget about 1% on top of the salary, or 10% with pension.",
    published: "2026-12-21",
    cover: {
      fact: "₦219,000",
      caption: "is what a ₦200,000 salary can cost you",
      marks: { bars: [200, 17, 2] },
    },
    product: {
      key: "people",
      text: "Add someone to CentaHR with a name, an email and a start date. They fill in their own bank, tax and pension details before the first payday.",
    },
    sources: [
      TAX_ADMINISTRATION_ACT,
      COMPENSATION_ACT,
      PENCOM_FAQ,
      [
        "Mondaq, on the Industrial Training Fund (Amendment) Act 2011",
        "https://www.mondaq.com/nigeria/employee-rights-labour-relations/199880/what-you-should-know-and-do-about-the-industrial-training-fund-amendment-act-2011",
      ],
      LABOUR_ACT,
      MINIMUM_WAGE,
    ],
  },
  {
    slug: "job-advert-sample",
    title: "Job advert sample: how to write one that gets the right people",
    description:
      "A job advert you can copy, why saying the pay helps, wording that shuts good people out, and what to do when 300 people apply.",
    answer:
      "Start with a plain job title, the place and the pay. List four or five tasks and no more than three things people need. Say how to apply, by when, and that it’s free. Describe the work, not the person, and leave out age, sex and religion.",
    published: "2026-12-21",
    cover: {
      fact: "3 things",
      caption: "they need, and no more than that",
      marks: { squares: 10, columns: 5, filled: [1, 2, 3] },
    },
    product: {
      key: "hiring",
      text: "Post the job from CentaHR with its own page and form. Applications land on one board, with email templates for the replies.",
    },
    sources: [
      CONSTITUTION,
      DISABILITY_ACT,
      DATA_PROTECTION_ACT,
    ],
  },
  {
    slug: "contractor-or-employee-nigeria",
    title: "Contractor or employee? How Nigerian law tells them apart",
    description:
      "The signs the Supreme Court looks at, three examples, what changes for tax, pension and leave, and points for a contractor agreement.",
    answer:
      "It depends on how the work is done, not what the agreement is called. Someone on a monthly salary, with your hours, your equipment and a manager, is an employee. Someone paid by the job who can send a substitute is a contractor.",
    published: "2026-12-21",
    cover: {
      fact: "6 signs",
      caption: "that tell a contractor from an employee",
      marks: { squares: 6, columns: 6, filled: range(1, 6) },
    },
    product: {
      key: "people",
      text: "CentaHR keeps everyone’s job, pay and start date on one record, so you can see who’s on payroll and who should be.",
    },
    sources: [
      [
        "Shena Security v Afropak, Supreme Court, 2008",
        "https://lawcarenigeria.com/shena-security-company-ltd-v-afropak-nigeria-ltd-ors-2008/",
      ],
      [
        "PwC, on withholding tax in Nigeria",
        "https://taxsummaries.pwc.com/nigeria/corporate/withholding-taxes",
      ],
      LABOUR_ACT,
      COMPENSATION_ACT,
    ],
  },
  {
    slug: "employee-records-ndpa",
    title: "Employee records and the NDPA: what to keep, and for how long",
    description:
      "The staff records the Labour Act makes you keep, what the Nigeria Data Protection Act says to delete, and a schedule you can copy.",
    answer:
      "The Labour Act says to keep each worker’s basic details and pay records for three years. The Nigeria Data Protection Act says not to keep more than you need, or for longer than you need. So write down what you hold and when you’ll delete it.",
    published: "2026-12-21",
    cover: {
      fact: "3 years",
      caption: "is how long the Labour Act says to keep records",
      marks: { squares: 36, columns: 12, filled: range(1, 36) },
    },
    product: {
      key: "people",
      text: "CentaHR keeps each person’s file in one place, and you decide who can see pay, documents and personal details.",
    },
    sources: [
      LABOUR_ACT,
      DATA_PROTECTION_ACT,
      [
        "TVC News, on the Lafarge Africa judgment of February 2026",
        "https://www.tvcnews.tv/court-fines-lafarge-n2m-for-using-ex-employees-name-details-online-after-dismissal",
      ],
    ],
  },
];
