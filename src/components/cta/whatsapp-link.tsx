"use client";

import { whatsappHref } from "@/data/site";
import { WhatsAppIcon } from "./whatsapp-icon";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

export function WhatsAppLink({
  source,
  className,
  label = "WhatsApp",
}: {
  source: string;
  className?: string;
  label?: string;
}) {
  const href = whatsappHref(source);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={() => track("whatsapp_click", { source })}
      className={cn(
        "inline-flex items-center justify-center h-[48px] gap-2 rounded-lg border border-border bg-white px-5 text-[15px] font-semibold text-foreground transition-colors hover:border-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <WhatsAppIcon className="size-[18px] shrink-0" />
      {label}
    </a>
  );
}
