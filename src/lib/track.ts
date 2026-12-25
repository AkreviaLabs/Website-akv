import { track as vercelTrack } from "@vercel/analytics";

export type TrackEvent =
  | "book_call_click"
  | "whatsapp_click"
  | "contact_submit"
  | "booking_complete";

export function track(event: TrackEvent, props: { source: string }): void {
  if (process.env.NEXT_PUBLIC_ANALYTICS_EVENTS !== "1") return;
  vercelTrack(event, props);
}
