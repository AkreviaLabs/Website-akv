import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { featuredProjects } from "@/data/projects";

export function RecentlyBuilt() {
  const projects = featuredProjects(3);
  if (projects.length === 0) return null;
  return (
    <div className="mt-8 flex flex-col gap-3 rounded-[14px] border border-border bg-card px-6 py-5 lg:mt-12 lg:flex-row lg:items-center lg:gap-8">
      <SectionLabel className="text-muted-foreground">Recently built</SectionLabel>
      {projects.map((p) => (
        <Link
          key={p.slug}
          href={`/work#${p.slug}`}
          className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground hover:text-accent-text"
        >
          {p.shortTitle ?? p.title}
          <ArrowRight aria-hidden className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]" />
        </Link>
      ))}
    </div>
  );
}
