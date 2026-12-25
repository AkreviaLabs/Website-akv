import Image from "next/image";
import { visible } from "@/lib/content-guard";
import { Placeholder } from "@/components/placeholder";
import type { Project } from "@/data/projects";

function Field({ label, value }: { label: string; value: string }) {
  const text = visible(value);
  if (!text) return null;
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-accent-text">{label}</dt>
      <dd className="mt-1 text-base text-foreground"><Placeholder text={text} /></dd>
    </div>
  );
}

function Shot({ image }: { image: NonNullable<Project["image"]> }) {
  const img = (
    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
  );
  if (image.frame === "laptop") {
    return (
      <div className="mb-4 overflow-hidden rounded-[10px] border border-border bg-sky-50">
        <div className="flex h-5 items-center gap-1 border-b border-border bg-card px-2.5" aria-hidden>
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
        </div>
        <div className="relative aspect-[16/10]">{img}</div>
      </div>
    );
  }
  if (image.frame === "phone") {
    return (
      <div className="mb-4 flex justify-center rounded-[10px] border border-border bg-sky-50 py-3">
        <div className="relative aspect-[9/16] w-24 overflow-hidden rounded-[14px] border-2 border-border bg-card">{img}</div>
      </div>
    );
  }
  return <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[10px] border border-border bg-sky-50">{img}</div>;
}

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const timeline = visible(project.timeline);
  const was = compact && project.was ? visible(project.was) : undefined;
  const outcome = compact ? visible(project.outcome) : undefined;
  return (
    <article id={project.slug} className="scroll-mt-28 flex h-full flex-col rounded-[14px] border border-border bg-card p-5 md:p-6">
      {project.image && <Shot image={project.image} />}
      {was && (
        <p className="mb-1 text-sm text-muted-foreground">
          Was: <Placeholder text={was} />
        </p>
      )}
      <h3 className="text-xl font-semibold tracking-[-0.035em] text-foreground">{project.title}</h3>
      {outcome && (
        <p className="mt-2 text-[15px] leading-[1.5] text-body">
          <Placeholder text={outcome} />
        </p>
      )}
      <p className="mt-2 text-sm text-muted-foreground">
        {project.kind}
        {timeline && (
          <>
            {" · "}
            <Placeholder text={timeline} />
          </>
        )}
      </p>
      {!compact && (
        <dl className="mt-5 flex flex-col gap-4">
          <Field label="Problem" value={project.problem} />
          <Field label="Built" value={project.built} />
          <Field label="Outcome" value={project.outcome} />
        </dl>
      )}
    </article>
  );
}
