import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CalEmbed } from "@/components/booking/cal-embed";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/data/site";

const PHONES = site.phones;

const label = "text-xs font-medium uppercase tracking-wide text-accent-text";
const h2 = "text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] md:text-[40px]";

export function ContactContent({ calLink, source }: { calLink: string | null; source: string }) {
  return (
    <>
      <Section id="book" className="pt-32 md:pt-40">
        <Container>
          <p className={label}>Contact</p>
          <h1 className={`mt-4 max-w-3xl ${h2} md:text-5xl`}>Book a free 30-min call</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            You&rsquo;ll speak with an engineer, not a salesperson.
          </p>
          <div className="mt-10">
            {calLink ? (
              <div className="rounded-2xl border border-border bg-card p-2 sm:p-4">
                <CalEmbed calLink={calLink} source={source} />
              </div>
            ) : (
              <div className="max-w-xl">
                <ContactForm source={source} />
              </div>
            )}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className={calLink ? "grid gap-12 lg:grid-cols-[1fr_320px]" : "max-w-xl"}>
            {calLink && (
              <div>
                <p className={label}>Prefer to write?</p>
                <h2 className={`mt-4 ${h2}`}>Send us a message</h2>
                <div className="mt-8 max-w-xl">
                  <ContactForm source={source} />
                </div>
              </div>
            )}
            <div className="flex flex-col gap-8">
              <WhatsAppLink source={`contact/${source}`} className="w-fit" />
              <div>
                <p className={label}>Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-3 block text-lg text-foreground transition-colors hover:text-accent-text"
                >
                  {site.email}
                </a>
              </div>
              <div>
                <p className={label}>Phone</p>
                <ul className="mt-3 space-y-2">
                  {PHONES.map((p) => (
                    <li key={p.number} className="flex items-baseline gap-2">
                      <a
                        href={`tel:${p.number.replace(/\s/g, "")}`}
                        className="text-lg text-foreground transition-colors hover:text-accent-text"
                      >
                        {p.number}
                      </a>
                      <span className="text-xs text-muted-foreground">{p.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-muted-foreground">Based in Delhi, working with clients anywhere.</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
