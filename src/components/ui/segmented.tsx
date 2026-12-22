"use client";

import { motion } from "motion/react";
import { useId } from "react";

type Props<T extends string> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Track colour. The dark one goes on dark sections. */
  dark?: boolean;
  className?: string;
};

/** One choice out of a few, shown side by side. */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  dark,
  className = "",
}: Props<T>) {
  const id = useId();
  return (
    <div
      role="group"
      aria-label={label}
      className={`segmented isolate ${dark ? "bg-deep" : "bg-white"} ${className}`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`relative transition-colors duration-200 ${option.value === value ? (dark ? "text-panel" : "text-white") : ""}`}
        >
          {option.value === value && (
            // The one pill, which slides to whichever choice is on.
            <motion.span
              layoutId={id}
              transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
              className={`absolute inset-0 -z-10 rounded-[40px] ${dark ? "bg-cream" : "bg-teal"}`}
            />
          )}
          {option.label}
        </button>
      ))}
    </div>
  );
}
