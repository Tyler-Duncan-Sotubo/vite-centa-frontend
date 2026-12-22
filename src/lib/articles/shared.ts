type Source = [name: string, href: string];

export const LABOUR_ACT: Source = [
  "Labour Act, Cap L1, Laws of the Federation of Nigeria 2004",
  "https://lawsofnigeria.placng.org/laws/L1.pdf",
];
export const TAX_ADMINISTRATION_ACT: Source = [
  "Nigeria Tax Administration Act 2025",
  "https://gazettengr.com/wp-content/uploads/NIGERIA-TAX-ADMINISTRATION-ACT-2025.pdf",
];
export const JRB_GUIDELINES: Source = [
  "Safeguard Global, on the Joint Revenue Board’s 2026 PAYE guidelines",
  "https://www.safeguardglobal.com/resources/blog/nigeria-tax-act-2025/",
];
export const PWC_INCOME: Source = [
  "PwC, what counts as income in Nigeria",
  "https://taxsummaries.pwc.com/nigeria/individual/income-determination",
];
export const PWC_TAX: Source = [
  "PwC, taxes on personal income in Nigeria",
  "https://taxsummaries.pwc.com/nigeria/individual/taxes-on-personal-income",
];
export const PWC_DEDUCTIONS: Source = [
  "PwC, deductions from personal income in Nigeria",
  "https://taxsummaries.pwc.com/nigeria/individual/deductions",
];
export const PENSION_ACT: Source = [
  "Pension Reform Act 2014",
  "https://www.pencom.gov.ng/wp-content/uploads/2018/01/PRA_2014.pdf",
];
export const PENCOM_FAQ: Source = [
  "National Pension Commission, frequently asked questions",
  "https://www.pencom.gov.ng/wp-content/uploads/2023/09/FREQUENTLY-ASKED-QUESTIONS-2023.pdf",
];
export const NHF_CHANGE: Source = [
  "Templars, on the change to the National Housing Fund Act",
  "https://www.templars-law.com/app/uploads/2023/04/Amendment-of-the-National-Housing-Fund-Act-and-Contribution-into-the-National-Housing-Fund.pdf",
];
export const COMPENSATION_ACT: Source = [
  "Employee’s Compensation Act 2010",
  "https://lawcarenigeria.com/employees-compensation-act-2010/",
];
export const MINIMUM_WAGE: Source = [
  "Mondaq, on the National Minimum Wage (Amendment) Act 2024",
  "https://mondaq.com/nigeria/employee-benefits-compensation/1510034/the-national-minimum-wage-amendment-act-2024-key-updates-and-practical-tips-for-employers-in-nigeria",
];
export const DATA_PROTECTION_ACT: Source = [
  "Nigeria Data Protection Act 2023",
  "https://lawcarenigeria.com/nigeria-data-protection-act-2023/",
];
export const COURT_TRENDS: Source = [
  "Chambers, employment law in Nigeria in 2026",
  "https://practiceguides.chambers.com/practice-guides/employment-2026/nigeria/trends-and-developments",
];
export const CONSTITUTION: Source = [
  "Constitution of the Federal Republic of Nigeria 1999",
  "https://www.constituteproject.org/constitution/Nigeria_2011",
];
export const DISABILITY_ACT: Source = [
  "TheNigeriaLawyer, on sections 28 and 29 of the disability discrimination Act 2018",
  "https://thenigerialawyer.com/rights-of-persons-with-disabilities-to-employment-and-fair-equal-working-condition-in-nigeria-appraisal-of-sections-28-29-of-the-discrimination-against-persons-with-disabilities-prohibition-act/",
];
export const HIV_ACT: Source = [
  "Southern Africa Litigation Centre, on the HIV and AIDS (Anti-Discrimination) Act 2014",
  "https://www.southernafricalitigationcentre.org/wp-content/uploads/2020/01/Booklet_Web-version-singles_view-only_v5.pdf",
];

/** 1, 2, 3 and so on, for the squares on a cover. */
export const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);
