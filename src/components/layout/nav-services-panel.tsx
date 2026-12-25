"use client";

import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SERVICE_ICON } from "@/data/hero-examples";
import { bookingHref } from "@/data/site";
import { ICONS } from "@/components/home/icons";
import { track } from "@/lib/track";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-white";

/** The "What we build" panel under the desktop navbar: six services and a way out for the unsure. */
export function NavServicesPanel({ id }: { id: string }) {
  return (
    <div
      id={id}
      className="grid grid-cols-2 gap-[4px] rounded-[16px] border border-border bg-white p-[10px] shadow-[0_24px_48px_-20px_rgba(0,36,107,0.25)]"
    >
      {SERVICES.map((s) => {
        const Icon = ICONS[SERVICE_ICON[s.slug]];
        return (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className={`grid grid-cols-[36px_1fr] gap-[12px] rounded-[10px] p-[12px] transition-colors hover:bg-sky-50 ${focusRing}`}
          >
            <span aria-hidden className="grid size-[36px] place-items-center rounded-[9px] bg-sky-50 text-accent-text">
              <Icon size={16} strokeWidth={1.9} />
            </span>
            <span>
              <span className="block text-[15px] font-semibold text-ink">{s.menuLabel}</span>
              <span className="mt-[2px] block text-[13px] leading-[1.4] text-muted-foreground">
                &ldquo;{s.say}&rdquo;
              </span>
            </span>
          </Link>
        );
      })}
      <div className="col-span-2 mt-[4px] flex items-center justify-between gap-[12px] rounded-[10px] bg-background px-[14px] py-[12px] text-[13.5px] text-muted-foreground">
        <span>Not sure which? That&rsquo;s normal.</span>
        <Link
          href={bookingHref("nav-menu")}
          onClick={() => track("book_call_click", { source: "nav-menu" })}
          className={`rounded-[4px] font-semibold text-accent-text hover:underline ${focusRing}`}
        >
          Tell us on a free call <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
