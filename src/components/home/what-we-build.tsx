import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionLabel } from "@/components/ui/section-label";
import { BuildTableRows } from "@/components/home/build-table-rows";
import { SERVICE_ICON } from "@/data/hero-examples";
import { SERVICES } from "@/data/services";
import { bookingHref } from "@/data/site";
import { visible } from "@/lib/content-guard";

export function WhatWeBuild() {
  const rows = SERVICES.map((s) => ({
    slug: s.slug,
    say: s.say,
    answer: s.answer,
    icon: SERVICE_ICON[s.slug],
    timeline: visible(s.timeline) ?? null,
  }));
  return (
    <Section>
      <Container>
        <SectionLabel>What we build</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] md:text-[40px]">
          Start with the problem. We&apos;ll work out what to build.
        </h2>
        <BuildTableRows rows={rows} elseHref={bookingHref("home-build-table")} />
      </Container>
    </Section>
  );
}
