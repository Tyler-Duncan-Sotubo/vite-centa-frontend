"use client";

import { useState } from "react";
import { Text } from "@/components/ui/type";

type Sheet = {
  tab: string;
  columns: string[];
  /** A cell starting with "!" is one of the sheet's problems. */
  rows: string[][];
  after: string;
  how: string;
};

const SHEETS: Sheet[] = [
  {
    tab: "Staff list",
    columns: ["Staff name", "Dept", "Resumption date", "Bank details"],
    rows: [
      ["Amara Okafor", "Sales", "03/02/2023", "Sent"],
      ["!OKAFOR AMARA", "!sales", "!Feb 2023", "Sent"],
      ["Tunde Bakare", "Operations", "14/08/2022", "!ask him"],
      ["Zainab Bello", "!Ops??", "01/09/2024", "!in email"],
    ],
    after: "One file for each person",
    how: "Upload this sheet as it is. CentaHR matches the columns and tells you which rows need fixing.",
  },
  {
    tab: "Leave 2026",
    columns: ["Name", "Days", "Taken", "Left"],
    rows: [
      ["Amara", "20", "6", "14"],
      ["Tunde", "20", "11", "!8"],
      ["Zainab", "20", "4", "!#REF!"],
      ["Kemi", "20", "!7 or 8", "!?"],
    ],
    after: "A balance that counts itself",
    how: "When a request is approved, the days come off. Staff can see what they have left without asking you.",
  },
  {
    tab: "Attendance",
    columns: ["Name", "Mon", "Tue", "Wed"],
    rows: [
      ["Amara", "8:02", "8:05", "!8"],
      ["Tunde", "9:40", "!P", "!P"],
      ["Zainab", "!", "8:00", "!"],
      ["Kemi", "8:11", "!on leave?", "8:09"],
    ],
    after: "A timesheet nobody types",
    how: "Staff clock in on their phones at the places you approve, and the day fills itself in.",
  },
  {
    tab: "Payroll Nov",
    columns: ["Name", "Gross", "PAYE", "Net"],
    rows: [
      ["Amara", "250,000", "!same as Oct", "!to check"],
      ["Tunde", "180,000", "!#VALUE!", "!#VALUE!"],
      ["Zainab", "320,000", "!old rate?", "!to check"],
      ["Kemi", "!new salary?", "!", "!"],
    ],
    after: "Tax worked out for each person",
    how: "PAYE, pension and NHF follow the Nigeria Tax Act 2025, and everyone gets a payslip on their phone.",
  },
  {
    tab: "Claims",
    columns: ["Name", "What for", "Amount", "Receipt"],
    rows: [
      ["Tunde", "Delivery", "18,500", "!on WhatsApp"],
      ["Kemi", "Diesel", "42,000", "!lost"],
      ["Amara", "Taxi", "6,000", "!on my desk"],
      ["Zainab", "Printing", "!9,000?", "Filed"],
    ],
    after: "The receipt stays with the claim",
    how: "Staff photograph it on the spot and their manager approves it. You can pay it back with their salary.",
  },
];

const LETTERS = ["A", "B", "C", "D"];

/** The workbook everyone has, sheet by sheet, and what replaces each one. */
export function Workbook() {
  const [open, setOpen] = useState(0);
  const sheet = SHEETS[open];
  return (
    <div className="split items-stretch gap-y-6">
      <div className="min-w-0 flex-[1.7_1_min(560px,100%)] overflow-hidden rounded-[14px] bg-white outline outline-[#a9c9b7]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[16px]">
            <caption className="sr-only">{sheet.tab}, as a spreadsheet</caption>
            <thead>
              <tr aria-hidden className="bg-[#eef3f0] text-center text-[14px] text-ink-2">
                <td className="w-11 border border-[#d5dfd9] py-1.5" />
                {LETTERS.map((letter) => (
                  <td key={letter} className="border border-[#d5dfd9]">
                    {letter}
                  </td>
                ))}
              </tr>
              <tr>
                <RowNumber n={1} />
                {sheet.columns.map((column) => (
                  <th key={column} scope="col" className="border border-[#d5dfd9] px-3 py-3 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sheet.rows.map((row, i) => (
                <tr key={i}>
                  <RowNumber n={i + 2} />
                  {row.map((cell, j) => {
                    const wrong = cell.startsWith("!");
                    return (
                      <td
                        key={j}
                        className={`h-12 border border-[#d5dfd9] px-3 ${wrong ? "bg-butter" : ""}`}
                      >
                        {wrong ? cell.slice(1) : cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div
          role="group"
          aria-label="Sheets in the workbook"
          className="flex flex-wrap gap-x-1 bg-[#eef3f0] px-3 pb-2"
        >
          {SHEETS.map(({ tab }, i) => (
            <button
              key={tab}
              type="button"
              aria-pressed={i === open}
              onClick={() => setOpen(i)}
              className={`min-h-11 rounded-b-lg px-4 text-[16px] ${i === open ? "bg-white font-semibold" : "text-ink-2 hover:text-ink"}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        className="stack flex-[1_1_min(300px,100%)] justify-center rounded-[26px] bg-panel p-9 text-cream max-[520px]:px-6"
      >
        <p className="text-[16px] text-panel-ink">On CentaHR</p>
        <h2 className="h3 text-[30px]">{sheet.after}</h2>
        <Text color="var(--color-panel-ink)">{sheet.how}</Text>
      </div>
    </div>
  );
}

const RowNumber = ({ n }: { n: number }) => (
  <td
    aria-hidden
    className="w-11 border border-[#d5dfd9] bg-[#eef3f0] py-3 text-center text-[14px] text-ink-2"
  >
    {n}
  </td>
);
