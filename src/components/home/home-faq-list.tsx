"use client";

import { useId, useState } from "react";
import { Check, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqRow {
  question: string;
  short: string;
  answer: string;
}

export function HomeFaqList({ items }: { items: readonly FaqRow[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((f, i) => {
        const isOpen = open === i;
        const panelId = `${base}-${i}`;
        return (
          <div key={f.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_28px] gap-4 rounded-md py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
              >
                <span>
                  <span className="block text-[16px] font-semibold tracking-[-0.015em] text-foreground sm:text-[17.5px]">
                    {f.question}
                  </span>
                  <span className="mt-1.5 flex items-center gap-2 text-[14.5px] font-medium text-ink sm:text-[15.5px]">
                    <Check aria-hidden className="size-[15px] shrink-0 text-ok" />
                    {f.short}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid size-[28px] place-items-center rounded-full border border-border text-muted-foreground transition-[transform,background-color,color] duration-[250ms] motion-reduce:transition-none",
                    isOpen && "rotate-45 border-ink bg-ink text-white",
                  )}
                >
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className={cn(
                "grid transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              {/* Closing: stay visible while the row collapses (250ms), then
                  turn invisible so the answer can't be focused or read. */}
              <div
                className={cn(
                  "overflow-hidden transition-[visibility] duration-0 motion-reduce:delay-0",
                  isOpen ? "visible delay-0" : "invisible delay-[250ms]",
                )}
              >
                <p className="max-w-[40em] pb-[18px] pl-[23px] text-[15.5px] leading-[1.6] text-muted-foreground sm:pr-11 sm:pb-5">
                  {f.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
