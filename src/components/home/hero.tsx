import { Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { BookCallLink } from "@/components/cta/book-call-link";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";
import { HeroStage } from "@/components/home/hero-stage";
import { RecentlyBuilt } from "@/components/home/recently-built";
import { site } from "@/data/site";

export function Hero() {
  const [before, after] = site.hero.headline.split(site.hero.highlight);
  return (
    <section className="border-b border-border pb-12 pt-[128px] md:pt-[144px]">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-7 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="text-balance text-[36px] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground lg:text-[56px]">
              {before}
              <span className="hl-marker">{site.hero.highlight}</span>
              {after}
            </h1>
            <p className="mt-4 max-w-[30em] text-pretty text-[16.5px] leading-[1.6] text-body lg:mt-6 lg:text-[18px]">
              {site.hero.subhead}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8 [&>a]:h-[52px] [&>a]:w-full sm:[&>a]:w-auto lg:[&>a]:h-[48px]">
              <BookCallLink source="home-hero" />
              <WhatsAppLink source="home-hero" />
            </div>
            <ul className="mt-4 flex flex-col gap-1.5 text-[13.5px] text-muted-foreground sm:flex-row sm:gap-5">
              {site.hero.reassurance.map((r) => (
                <li key={r} className="inline-flex items-center gap-1.5">
                  <Check aria-hidden className="h-[15px] w-[15px] shrink-0 text-ok" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <HeroStage />
        </div>
        <RecentlyBuilt />
      </Container>
    </section>
  );
}
