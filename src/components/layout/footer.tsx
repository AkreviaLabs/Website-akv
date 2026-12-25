import Link from "next/link";
import Image from "next/image";
import { ArrowUp, MapPin } from "lucide-react";
import { Container } from "./container";
import { BookCallLink } from "@/components/cta/book-call-link";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";
import { SERVICES } from "@/data/services";
import { site } from "@/data/site";
import { visible } from "@/lib/content-guard";
import { Placeholder } from "@/components/placeholder";

const COMPANY = [
  { href: "/work", label: "Work" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/team", label: "Who you'll work with" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const focus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink";
const colLink = `block w-fit py-[12px] text-[14.5px] md:py-[5px] text-on-ink/80 transition-colors hover:text-white ${focus}`;
const heading = "mb-[14px] text-[12px] font-semibold uppercase tracking-[0.08em] text-sky-300";

export function Footer() {
  const linkedin = visible(site.linkedin);
  return (
    <footer className="bg-ink pt-[56px] pb-[28px] text-on-ink">
      <Container>
        <div className="grid grid-cols-2 gap-[28px] md:grid-cols-[1.4fr_1fr_1fr_1.1fr] md:gap-[40px]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className={`inline-flex items-center ${focus}`}>
              <Image src="/assets/logo-dark.png" alt="Akrevia" width={148} height={34} className="object-contain" />
            </Link>
            <p className="mt-[16px] max-w-[22em] text-[15px] leading-[1.55] text-on-ink/80">{site.tagline}</p>
            <p className="mt-[16px] inline-flex items-center gap-[8px] text-[13.5px] text-on-ink/70">
              <MapPin aria-hidden className="size-[16px] shrink-0 text-sky-300" />
              {site.location}
            </p>
          </div>

          <nav aria-labelledby="footer-build">
            <h2 id="footer-build" className={heading}>What we build</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={colLink}>{s.menuLabel}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className={heading}>Company</h2>
            <ul>
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={colLink}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-talk" className="col-span-2 md:col-span-1">
            <h2 id="footer-talk" className={heading}>Talk to us</h2>
            <div className="grid justify-items-start gap-[8px]">
              <BookCallLink source="footer" variant="onInk" className="h-[40px] px-[16px] text-[14px]" />
              <WhatsAppLink
                source="footer"
                className="h-[40px] border-on-ink/30 bg-transparent px-[16px] text-[14px] text-on-ink hover:border-on-ink/60 hover:bg-on-ink/10 focus-visible:ring-sky-300 focus-visible:ring-offset-ink"
              />
              <a href={`mailto:${site.email}`} className={`mt-[6px] py-[12px] text-[14px] text-on-ink/80 md:py-0 transition-colors hover:text-white ${focus}`}>
                {site.email}
              </a>
              {linkedin &&
                (linkedin.startsWith("http") ? (
                  <a href={linkedin} target="_blank" rel="noopener" className={`py-[12px] text-[14px] text-on-ink/80 md:py-0 transition-colors hover:text-white ${focus}`}>
                    LinkedIn
                  </a>
                ) : (
                  <span className="text-[14px] text-on-ink/80">
                    LinkedIn: <Placeholder text={linkedin} />
                  </span>
                ))}
            </div>
          </section>
        </div>

        <div className="mt-[40px] flex flex-col gap-[8px] border-t border-on-ink/15 pt-[20px] text-[13px] text-on-ink/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.legalName}</p>
          <a href="#top" className={`inline-flex w-fit items-center gap-[6px] py-[12px] sm:py-0 text-on-ink/80 transition-colors hover:text-white ${focus}`}>
            Back to top
            <ArrowUp aria-hidden className="size-[14px]" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
