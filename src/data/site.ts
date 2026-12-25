// Site-wide config. NEXT_PUBLIC_* values must be read as literal
// process.env.NAME so Next inlines them into the client bundle.

const calLink = process.env.NEXT_PUBLIC_CAL_LINK?.trim() || null;
// Phone numbers shown on the contact page. WhatsApp uses the Sales number
// unless NEXT_PUBLIC_WHATSAPP_NUMBER overrides it (set it to an empty string
// to hide every WhatsApp button).
const phones = [
  { label: "Sales", number: "+91 70429 54831" },
  { label: "Support", number: "+91 93184 21533" },
] as const;
const DEFAULT_WHATSAPP = phones[0].number;
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? DEFAULT_WHATSAPP).trim() || null;

export const site = {
  name: "Akrevia",
  legalName: "Akrevia Labs LLP",
  url: "https://akrevia.in",
  city: "Delhi",
  email: "admin@akrevia.in",
  linkedin: "TODO: confirm",
  tagline: "We work out what your business needs, then build it.",
  location: "Delhi, India · Working with clients worldwide",
  hero: {
    headline: "We make running your business easier with software.",
    highlight: "easier",
    subhead:
      "Tell us how your business runs today. We work out what it needs, whether that's a website, an app, an automation or AI, and build it.",
    reassurance: ["Free, no obligation", "You talk to an engineer, not a salesperson"],
  },
  // Founders must approve the hero copy above. While this holds the
  // placeholder marker (see content-guard) the launch check blocks
  // production; replace it with e.g. "approved" once they sign off.
  heroApproved: "TODO: confirm",
  calLink,
  phones,
  whatsappNumber,
} as const;

export function whatsappHref(source: string, message?: string): string | null {
  const digits = site.whatsappNumber?.replace(/\D/g, "");
  if (!digits) return null;
  const text =
    message ?? `Hi Akrevia, I'd like to talk about a project. (from: ${source})`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function bookingHref(source: string): string {
  return `/contact?source=${encodeURIComponent(source)}#book`;
}
