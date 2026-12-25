"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { bookingHref } from "@/data/site";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

type Variant = "primary" | "onInk" | "compact";

const base =
  "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<Variant, string> = {
  primary: "h-[48px] bg-ink px-5 text-[15px] font-semibold text-white hover:bg-[#001B52]",
  onInk:
    "h-[48px] bg-ink-button px-5 text-[15px] font-semibold text-ink-button-foreground hover:bg-ink-button/90 focus-visible:ring-sky-300 focus-visible:ring-offset-ink",
  compact: "bg-ink px-4 py-2 text-sm text-white hover:bg-ink/90",
};

export function BookCallLink({
  source,
  variant = "primary",
  children = "Book a free 30-min call",
  className,
}: {
  source: string;
  variant?: Variant;
  children?: ReactNode;
  /** Extra classes merged after the variant (e.g. a size override). */
  className?: string;
}) {
  return (
    <Link
      href={bookingHref(source)}
      className={cn(base, variants[variant], className)}
      onClick={() => track("book_call_click", { source })}
    >
      {children}
    </Link>
  );
}
