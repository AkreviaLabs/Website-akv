import Image from "next/image";
import { Container } from "@/components/layout/container";
import { BookCallLink } from "@/components/cta/book-call-link";
import { TEAM, CLOSING_FACE } from "@/data/team";
import { hasTodo } from "@/lib/content-guard";

function initials(name: string) {
  return name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

export function CtaBand({
  source,
  heading = "Tell us what's slowing your business down.",
}: {
  source: string;
  heading?: string;
}) {
  const person = hasTodo(CLOSING_FACE) ? undefined : TEAM.find((p) => p.slug === CLOSING_FACE);
  return (
    <section className="border-b border-on-ink/10 bg-ink py-[56px] text-on-ink md:py-[72px]">
      <Container>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.035em] md:text-5xl">{heading}</h2>
        <div className="mt-8 flex items-center gap-4">
          {person &&
            (person.photo ? (
              <Image src={person.photo} alt={person.name} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
            ) : (
              <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-100 text-lg font-medium text-ink">
                {initials(person.name)}
              </span>
            ))}
          <p className="text-lg">You&apos;ll speak with an engineer, not a salesperson.</p>
        </div>
        <div className="mt-8">
          <BookCallLink source={source} variant="onInk" />
        </div>
      </Container>
    </section>
  );
}
