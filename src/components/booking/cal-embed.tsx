"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { track } from "@/lib/track";

export function CalEmbed({ calLink, source }: { calLink: string; source: string }) {
  useEffect(() => {
    let cancelled = false;
    getCalApi().then((cal) => {
      if (cancelled) return;
      cal("on", {
        action: "bookingSuccessfulV2",
        callback: () => track("booking_complete", { source }),
      });
    });
    return () => {
      cancelled = true;
    };
  }, [source]);

  return (
    <Cal
      calLink={calLink}
      style={{ width: "100%", minHeight: 560 }}
      config={{ layout: "month_view", "metadata[source]": source }}
    />
  );
}
