/** The name is the logo: "Centa" in coral, "HR" in the text colour around it. */
export function Logo({ size = 31 }: { size?: number }) {
  return (
    <span
      className="font-display font-bold text-coral"
      style={{ fontSize: size, lineHeight: 1, letterSpacing: "-0.045em" }}
    >
      Centa<span className="font-medium text-[var(--logo-hr,#14212b)]">HR</span>
    </span>
  );
}
