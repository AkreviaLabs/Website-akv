import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionLabel } from "@/components/ui/section-label";
import { BookCallLink } from "@/components/cta/book-call-link";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";
import { HomeFaqList } from "@/components/home/home-faq-list";
import { HOME_FAQS } from "@/data/faqs";

function AskCard({ className }: { className: string }) {
  return (
    <div className={`rounded-[14px] border border-border bg-white p-[18px] ${className}`}>
      <b className="block text-[15px] font-semibold text-ink">Still have a question?</b>
      <span className="mt-1 block text-[14px] text-muted-foreground">Ask the engineers directly.</span>
      <div className="mt-3.5 flex flex-wrap gap-2">
        <BookCallLink source="home-faq" variant="compact">
          Book a free call
        </BookCallLink>
        <WhatsAppLink source="home-faq" className="h-auto px-4 py-2 text-sm" />
      </div>
    </div>
  );
}

export function HomeFaq() {
  const items = HOME_FAQS.map((f) => ({ question: f.question, short: f.short ?? "", answer: f.answer }));
  return (
    <Section>
      <Container>
        <div className="grid gap-2 md:grid-cols-[400px_1fr] md:gap-14">
          <div className="md:sticky md:top-24 md:self-start">
            <SectionLabel>Common questions</SectionLabel>
            <h2 className="mt-3 text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] text-balance md:text-[40px]">
              Before you book a call
            </h2>
            <p className="mt-3 max-w-[34em] text-[16.5px] leading-[1.55] text-foreground md:text-[18px]">
              The short answers are right here. Open any question for the detail.
            </p>
            <AskCard className="mt-6 hidden md:block" />
          </div>
          <div>
            <HomeFaqList items={items} />
            <AskCard className="mt-5 md:hidden" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
