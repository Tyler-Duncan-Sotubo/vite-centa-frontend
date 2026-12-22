const COLUMNS = [
  ["Staff name", "Full name"],
  ["Email add.", "Email"],
  ["Resumption date", "Start date"],
  ["Dept", "Department"],
  ["Position held", "Job role"],
  ["Monthly gross", "Monthly pay"],
];

/** A visitor's own spreadsheet headings, joined to CentaHR's. */
export function ColumnMatch() {
  return (
    <>
      <div className="mb-3.5 flex justify-between text-[16px] font-semibold">
        <span>Your spreadsheet</span>
        <span>CentaHR</span>
      </div>
      <ul className="flex flex-col gap-2.5 text-[17px] max-[480px]:text-[16px]">
        {COLUMNS.map(([theirs, ours]) => (
          <li key={theirs} className="flex items-center gap-3">
            <span className="min-w-0 flex-1 border border-[#c9b3a4] bg-white px-4 py-3.5">
              {theirs}
            </span>
            <svg
              aria-hidden
              width="64"
              height="12"
              viewBox="0 0 64 12"
              className="flex-none max-[480px]:w-8"
            >
              <path d="M0 6h56" fill="none" stroke="#c46a35" strokeWidth="2" />
              <circle cx="58" cy="6" r="5" fill="#c46a35" />
            </svg>
            <span className="min-w-0 flex-1 rounded-[30px] bg-ink py-3.5 pl-[22px] pr-4 font-semibold text-white">
              {ours}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
