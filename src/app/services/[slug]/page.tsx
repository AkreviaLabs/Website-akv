import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { FaqItem } from "@/components/ui/faq-item";
import { ProjectCard } from "@/components/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { BookCallLink } from "@/components/cta/book-call-link";
import { WhatsAppLink } from "@/components/cta/whatsapp-link";
import { SERVICES, getService, type ServiceSlug } from "@/data/services";
import { projectsFor } from "@/data/projects";
import { visible } from "@/lib/content-guard";
import { Placeholder } from "@/components/placeholder";

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams(): Promise<{ slug: ServiceSlug }[]> {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Page not found" };
  return {
    title: { absolute: service.seo.title },
    description: service.seo.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: `/services/${service.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: service.seo.title,
      description: service.seo.description,
    },
  };
}

const h2 = "max-w-2xl text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] md:text-[40px]";

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const source = `services/${service.slug}`;
  const timeline = visible(service.timeline);
  const projects = projectsFor(service.slug).slice(0, 2);
  const faqs = service.faqs
    .map((f) => ({ question: f.question, answer: visible(f.answer) }))
    .filter((f): f is { question: string; answer: string } => f.answer !== null);

  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-border pb-16 pt-28 md:pb-28 md:pt-40">
          <Container>
            <p className="text-xs font-medium uppercase tracking-wide text-accent-text">{service.title}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl">
              {service.headline}
            </h1>
            <p className="mt-6 max-w-xl text-[18px] text-body">{service.subhead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookCallLink source={source} />
              <WhatsAppLink source={source} />
            </div>
          </Container>
        </section>

        <Reveal>
          <Section>
            <Container>
              <p className="text-xs font-medium uppercase tracking-wide text-accent-text">Signs</p>
              <h2 className={`mt-3 ${h2}`}>Signs you&apos;re here</h2>
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {service.signs.map((t) => (
                  <li key={t} className="rounded-2xl border border-border bg-card p-6 text-base text-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        </Reveal>

        <Reveal>
          <Section>
            <Container>
              <p className="text-xs font-medium uppercase tracking-wide text-accent-text">Scope</p>
              <h2 className={`mt-3 ${h2}`}>What we&apos;d build</h2>
              <ul className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
                {service.weBuild.map((t) => (
                  <li key={t} className="py-5 text-base text-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        </Reveal>

        <Reveal>
          <Section>
            <Container>
              <p className="text-xs font-medium uppercase tracking-wide text-accent-text">Process</p>
              <h2 className={`mt-3 ${h2}`}>How it works</h2>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground">
                We start with a free call, send you a written plan and timeline, show you working software through the
                build, then launch and stay on to support it.
              </p>
              {timeline && (
                <p className="mt-6 text-base text-foreground">
                  <span className="font-medium">Typical timeline:</span> <Placeholder text={timeline} />
                </p>
              )}
            </Container>
          </Section>
        </Reveal>

        {projects.length > 0 && (
          <Reveal>
            <Section>
              <Container>
                <p className="text-xs font-medium uppercase tracking-wide text-accent-text">Work</p>
                <h2 className={`mt-3 ${h2}`}>Past work</h2>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {projects.map((p) => (
                    <ProjectCard key={p.title} project={p} />
                  ))}
                </div>
              </Container>
            </Section>
          </Reveal>
        )}

        {faqs.length > 0 && (
          <Reveal>
            <Section>
              <Container>
                <h2 className={h2}>Common questions</h2>
                <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
                  {faqs.map((f) => (
                    <FaqItem key={f.question} question={f.question} answer={f.answer} />
                  ))}
                </div>
              </Container>
            </Section>
          </Reveal>
        )}

        <CtaBand source={`services-${service.slug}-closing`} />
      </main>
      <Footer />
    </>
  );
}
