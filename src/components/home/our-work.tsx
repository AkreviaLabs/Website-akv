import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionLabel } from "@/components/ui/section-label";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects } from "@/data/projects";

export function OurWork() {
  const projects = featuredProjects(3);
  if (projects.length === 0) return null;
  return (
    <Section>
      <Container>
        <SectionLabel>Our work</SectionLabel>
        <h2 className="mt-3 max-w-2xl text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] md:text-[40px]">
          Things we&apos;ve built for businesses like yours.
        </h2>
        <p className="mt-3 max-w-xl text-[18px] leading-[1.55] text-body">
          Client names stay private. The problems and results don&apos;t.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} compact />
          ))}
        </div>
        <Link href="/work" className="mt-8 inline-block font-medium text-accent-text underline-offset-4 hover:underline">
          See all work →
        </Link>
      </Container>
    </Section>
  );
}
