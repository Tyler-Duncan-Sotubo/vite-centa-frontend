"use client";

import { useState } from "react";
import approvals from "@/assets/phone/approvals.webp";
import clockIn from "@/assets/phone/clock-in.webp";
import leave from "@/assets/phone/leave.webp";
import managerHome from "@/assets/phone/manager-home.webp";
import payslips from "@/assets/phone/payslips.webp";
import teamAttendance from "@/assets/phone/team-attendance.webp";
import { Handset } from "@/components/ui/media";
import { Segmented } from "@/components/ui/segmented";

const ROLES = [
  { value: "staff", label: "Your staff" },
  { value: "managers", label: "Your managers" },
] as const;

type Role = (typeof ROLES)[number]["value"];

const PHONES = {
  staff: [
    {
      src: clockIn,
      alt: "The staff home screen, clocked in",
      caption: "Clock in when you arrive",
    },
    {
      src: leave,
      alt: "The Leave screen, with balances and requests",
      caption: "Ask for leave and see what’s left",
    },
    { src: payslips, alt: "The Payslips screen", caption: "Open any payslip, any time" },
  ],
  managers: [
    {
      src: managerHome,
      alt: "The manager’s home screen",
      caption: "See what needs you today",
    },
    {
      src: approvals,
      alt: "The Approvals screen, with requests to approve or reject",
      caption: "Approve or reject in a tap",
    },
    {
      src: teamAttendance,
      alt: "The team attendance screen",
      caption: "Check who’s in and who’s late",
    },
  ],
} satisfies Record<Role, unknown[]>;

export function PhonesByRole() {
  const [role, setRole] = useState<Role>("staff");
  return (
    <>
      <Segmented
        label="Whose phone"
        options={ROLES}
        value={role}
        onChange={setRole}
        className="mb-11"
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] items-start gap-x-16 gap-y-10">
        {PHONES[role].map((phone, i) => (
          <figure key={phone.caption} className="w-full max-w-[330px] justify-self-center">
            <Handset src={phone.src} alt={phone.alt} className="w-full" first={i === 0} />
            <figcaption className="mt-5 text-center text-[18px] font-semibold">
              {phone.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
