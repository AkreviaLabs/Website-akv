import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionLabel } from "@/components/ui/section-label";
import { BookCallLink } from "@/components/cta/book-call-link";
import { HOW_IT_WORKS } from "@/data/how-it-works";
import { HowItWorksStack } from "./how-it-works-stack";
import styles from "./how-it-works.module.css";

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <Container>
        <SectionLabel>How it works</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] md:text-[40px]">
          {HOW_IT_WORKS.heading}
        </h2>
        <p className="mt-3 max-w-[34em] text-[16.5px] leading-[1.55] text-body md:text-[18px]">{HOW_IT_WORKS.lead}</p>
        <HowItWorksStack steps={HOW_IT_WORKS.steps}>
          <div className={styles.cta}>
            <BookCallLink source="home-how-it-works" variant="primary" />
            <span>{HOW_IT_WORKS.ctaNote}</span>
          </div>
        </HowItWorksStack>
      </Container>
    </Section>
  );
}
