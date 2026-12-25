"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ICONS } from "@/components/home/icons";
import { Placeholder } from "@/components/placeholder";
import type { IconKey } from "@/data/hero-examples";
import { cn } from "@/lib/utils";

export interface BuildRow {
  slug: string;
  say: string;
  answer: string;
  icon: IconKey;
  /** Already passed through visible(); null when hidden. */
  timeline: string | null;
}

const STEP_MS = 260;
const LIT_MS = 700;

// Each row reacts the same way to hover, keyboard focus and the one-time light-up.
const ROW =
  "group relative grid grid-cols-1 items-center gap-2.5 border-b border-border px-4 py-4 transition-colors duration-200 last:border-b-0 hover:bg-[#FBFCFE] focus-visible:bg-[#FBFCFE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring data-[lit=true]:bg-[#FBFCFE] sm:grid-cols-[1fr_64px_1fr] sm:gap-0 sm:px-7 sm:py-[18px]";
const FILL =
  "group-hover:w-full group-focus-visible:w-full group-data-[lit=true]:w-full";
const HEAD =
  "group-hover:border-accent-text group-focus-visible:border-accent-text group-data-[lit=true]:border-accent-text";
const PILL =
  "group-hover:bg-ink group-hover:text-white group-focus-visible:bg-ink group-focus-visible:text-white group-data-[lit=true]:bg-ink group-data-[lit=true]:text-white";
const PILL_ICON =
  "group-hover:bg-white/15 group-hover:text-white group-focus-visible:bg-white/15 group-focus-visible:text-white group-data-[lit=true]:bg-white/15 group-data-[lit=true]:text-white";

export function BuildTableRows({ rows, elseHref }: { rows: BuildRow[]; elseHref: string }) {
  const tableRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<ReadonlySet<number>>(new Set());

  useEffect(() => {
    const el = tableRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        for (let i = 0; i <= rows.length; i++) {
          timers.push(setTimeout(() => setLit((s) => new Set(s).add(i)), i * STEP_MS));
          timers.push(
            setTimeout(
              () =>
                setLit((s) => {
                  const n = new Set(s);
                  n.delete(i);
                  return n;
                }),
              i * STEP_MS + LIT_MS,
            ),
          );
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [rows.length]);

  const connector = (
    <span aria-hidden className="relative mx-2.5 hidden h-0.5 rounded-sm bg-[#E4E9F3] sm:block">
      <b className={cn("absolute inset-0 w-0 rounded-sm bg-accent-text transition-[width] duration-300 motion-reduce:transition-none", FILL)} />
      <span
        className={cn(
          "absolute -top-[3px] -right-0.5 h-2 w-2 rotate-45 border-t-2 border-r-2 border-[#CBD3E3] transition-colors duration-300",
          HEAD,
        )}
      />
    </span>
  );

  return (
    <div ref={tableRef} className="mt-8 overflow-hidden rounded-[20px] border border-border bg-card">
      <div className="hidden grid-cols-[1fr_64px_1fr] border-b border-border bg-[#FBFCFE] px-7 py-3.5 text-[12px] font-semibold tracking-[0.06em] text-muted-foreground uppercase sm:grid">
        <span>If you&apos;re saying…</span>
        <span />
        <span>We&apos;d usually build</span>
      </div>
      {rows.map((r, i) => {
        const Icon = ICONS[r.icon];
        return (
          <Link key={r.slug} href={`/services/${r.slug}`} data-lit={lit.has(i) ? "true" : undefined} className={ROW}>
            <span className="text-[16.5px] font-medium tracking-[-0.01em] text-foreground after:mt-2 after:ml-[13px] after:block after:h-2.5 after:w-0.5 after:bg-[#CBD3E3] sm:text-[19px] sm:after:hidden">
              {`\u201C${r.say}\u201D`}
            </span>
            {connector}
            <span className="flex items-center justify-between gap-2 sm:gap-3">
              <span className={cn("inline-flex h-9 items-center gap-2 rounded-xl bg-sky-50 py-0 pr-3.5 pl-2 text-[14.5px] font-semibold text-ink transition-colors duration-200 motion-reduce:transition-none sm:h-10 sm:text-[16px]", PILL)}>
                <span className={cn("grid h-[26px] w-[26px] place-items-center rounded-lg bg-white text-accent-text transition-colors duration-200 motion-reduce:transition-none", PILL_ICON)}>
                  <Icon aria-hidden className="h-4 w-4" />
                </span>
                {r.answer}
              </span>
              <span className="flex items-center gap-3.5 text-[13.5px] text-muted-foreground">
                {r.timeline ? (
                  <span className="hidden sm:inline">
                    Usually <Placeholder text={r.timeline} />
                  </span>
                ) : null}
                <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-accent-text transition-transform duration-200 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] group-data-[lit=true]:translate-x-[3px] motion-reduce:transition-none" />
              </span>
            </span>
          </Link>
        );
      })}
      <Link
        href={elseHref}
        data-lit={lit.has(rows.length) ? "true" : undefined}
        className={ROW}
      >
        <span className="text-[16.5px] font-medium tracking-[-0.01em] text-muted-foreground after:mt-2 after:ml-[13px] after:block after:h-2.5 after:w-0.5 after:bg-[#CBD3E3] sm:text-[19px] sm:after:hidden">
          Something else?
        </span>
        {connector}
        <span className="flex items-center justify-between gap-2 sm:gap-3">
          <span className={cn("inline-flex h-9 items-center gap-2 rounded-xl border border-dashed border-accent-text bg-card py-0 pr-3.5 pl-2 text-[14.5px] font-semibold text-accent-text transition-colors duration-200 motion-reduce:transition-none sm:h-10 sm:text-[16px] group-hover:border-ink group-focus-visible:border-ink group-data-[lit=true]:border-ink", PILL)}>
            <span className={cn("grid h-[26px] w-[26px] place-items-center rounded-lg bg-sky-50 text-accent-text transition-colors duration-200 motion-reduce:transition-none", PILL_ICON)}>
              <MessageCircle aria-hidden className="h-4 w-4" />
            </span>
            Tell us on a free call
          </span>
          <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-accent-text transition-transform duration-200 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px] group-data-[lit=true]:translate-x-[3px] motion-reduce:transition-none" />
        </span>
      </Link>
    </div>
  );
}
