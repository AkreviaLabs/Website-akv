import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { PROJECTS } from "@/data/projects";

const title = "Work";
const description =
  "Software we have built for businesses: the problem, what we built and what changed. Client names are kept private.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title, description, url: "/work" },
  twitter: { card: "summary_large_image", title, description },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-border pb-16 pt-28 md:pb-28 md:pt-40">
          <Container>
            <p className="text-xs font-medium uppercase tracking-wide text-accent-text">Work</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl">
              Problems we&apos;ve solved with software.
            </h1>
            <p className="mt-6 max-w-xl text-[18px] text-body">
              Each project starts with a business problem. Here is what it was, what we built and what changed. We keep
              client names private.
            </p>
          </Container>
        </section>

        <Reveal>
          <Section>
            <Container>
              <div className="grid gap-5 md:grid-cols-2">
                {PROJECTS.map((p) => (
                  <ProjectCard key={p.title} project={p} />
                ))}
              </div>
            </Container>
          </Section>
        </Reveal>

        <CtaBand source="work" />
      </main>
      <Footer />
    </>
  );
}
