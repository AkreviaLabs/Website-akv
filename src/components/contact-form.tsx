"use client";

import { useState, type FormEvent } from "react";
import { sendContactEmail } from "@/app/actions/contact";
import { site } from "@/data/site";
import { track } from "@/lib/track";

const FIELD_CLASS =
  "mt-2 w-full rounded-lg border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
const LABEL_CLASS = "text-sm font-medium text-foreground";

export function ContactForm({ source = "contact" }: { source?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    setErrorMessage("");

    try {
      const result = await sendContactEmail(new FormData(form));

      if ("error" in result) {
        setStatus("error");
        setErrorMessage(result.error);
      } else {
        track("contact_submit", { source });
        setStatus("success");
        form.reset();
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        `Something went wrong sending that. Please email ${site.email} or message us on WhatsApp.`,
      );
    }
  }

  const loading = status === "loading";

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <input type="hidden" name="source" value={source} />
      <div>
        <label htmlFor="name" className={LABEL_CLASS}>Name</label>
        <input id="name" name="name" type="text" required disabled={loading} autoComplete="name" className={FIELD_CLASS} />
      </div>
      <div>
        <label htmlFor="contact" className={LABEL_CLASS}>Email or phone</label>
        <input id="contact" name="contact" type="text" required disabled={loading} autoComplete="email" className={FIELD_CLASS} />
      </div>
      <div>
        <label htmlFor="message" className={LABEL_CLASS}>What&rsquo;s slowing you down?</label>
        <textarea id="message" name="message" required rows={5} disabled={loading} className={`${FIELD_CLASS} resize-none`} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <button
          type="submit"
          disabled={loading || status === "success"}
          className="inline-flex w-fit items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50"
        >
          {loading ? "Sending..." : status === "success" ? "Sent" : "Send message"}
        </button>
        <div aria-live="polite">
          {status === "success" && (
            <p className="text-sm text-accent-text">Thanks. We&rsquo;ll get back to you shortly.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-destructive">{errorMessage || "Something went wrong. Please try again."}</p>
          )}
        </div>
      </div>
    </form>
  );
}
