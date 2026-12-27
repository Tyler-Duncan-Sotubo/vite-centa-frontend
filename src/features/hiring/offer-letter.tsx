export function OfferLetter() {
  return (
    <div className="max-w-[520px] border border-[#b5d3c1] bg-white px-12 pb-[42px] pt-12 text-[17px] leading-relaxed max-[520px]:px-6 max-[520px]:pt-8">
      <p className="mb-[22px]">17 November 2026</p>
      <p className="display mb-[18px] text-[26px] leading-[1.1] tracking-[-0.03em]">
        Offer of employment
      </p>
      <p className="mb-3.5">Dear Seun,</p>
      <p className="mb-3.5">
        We’d love you to join us as a <strong>Sales Associate</strong> from{" "}
        <strong>1 December 2026</strong>, on a monthly salary of <strong>₦240,000</strong>.
      </p>
      <p className="mb-[30px]">To accept, sign below and send this back.</p>
      <svg role="img" aria-label="Seun’s signature" width="190" height="60" viewBox="0 0 190 60">
        <path
          d="M6 40c14-30 26-34 24-18-2 14-22 18-16 26 8 8 24-18 30-22-4 12-4 18 2 18 8 0 12-18 18-18 4 0-4 18 4 18 7 0 10-18 16-18s-3 18 5 17c18-3 30-32 38-31 7 2-14 30-4 31 10 0 16-14 24-14s2 13 12 11 12-7 24-7"
          fill="none"
          stroke="#1d3fa5"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="mt-1.5 max-w-[260px] border-t border-ink pt-2 text-[16px]">
        Seun Balogun, 18 November 2026
      </p>
    </div>
  );
}
