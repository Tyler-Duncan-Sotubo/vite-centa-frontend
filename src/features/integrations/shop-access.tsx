"use client";

import { useState } from "react";
import { Access, ToolWindow } from "./windows";

/** The one-tap question HR gets when someone moves, for the visitor to answer. */
export function ShopAccess() {
  const [moved, setMoved] = useState<boolean | null>(null);
  return (
    <ToolWindow tool="salescenta" name="Who can use SalesCenta">
      <Access name="Adaeze Umeh" detail="Help in the shop, Ikeja" status="Invited" />
      <Access
        name="Bola Adeyemi"
        detail={`Run the store, ${moved ? "Lekki" : "Ikeja"}`}
        status="Active"
      />
      <div aria-live="polite" className="min-h-[148px] bg-butter px-5 py-4 text-[16px] leading-[1.45] max-[420px]:min-h-[172px]">
        {moved === null ? (
          <>
            <p className="font-semibold">
              Bola Adeyemi moved to Lekki. Move their SalesCenta access to Lekki?
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setMoved(true)}
                className="button button-primary button-small"
              >
                Yes, move it
              </button>
              <button
                type="button"
                onClick={() => setMoved(false)}
                className="button button-outline button-small"
              >
                No
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="font-semibold">
              {moved
                ? "Done. Bola sells from Lekki now."
                : "Fine. Bola keeps the Ikeja store."}
            </p>
            <button
              type="button"
              onClick={() => setMoved(null)}
              className="mt-2 min-h-11 font-semibold underline underline-offset-4"
            >
              Ask me again
            </button>
          </>
        )}
      </div>
      <Access name="Femi Ade" detail="Left on 27 November" status="Switched off" ended />
    </ToolWindow>
  );
}
