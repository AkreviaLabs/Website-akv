import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { TEAM, type Person } from "@/data/team";
import { hasTodo, visible } from "@/lib/content-guard";
import { Placeholder } from "@/components/placeholder";

const title = "Who you'll work with";
const description =
  "The engineers behind Akrevia. You speak with them directly, from the first call to launch and support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/team" },
  openGraph: { title, description, url: "/team" },
  twitter: { card: "summary_large_image", title, description },
};

function initials(name: string) {
  return name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function LinkedIn({ person }: { person: Person }) {
  const url = visible(person.linkedin);
  if (url && url.startsWith("http")) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-sm font-medium text-accent-text underline underline-offset-4"
      >
        LinkedIn<span className="sr-only"> profile of {person.name}</span>
      </a>
    );
  }
  // Placeholder shows on preview so founders notice it; hidden in production.
  if (hasTodo(person.linkedin) && url) {
    return (
      <p className="mt-4 text-sm text-muted-foreground">
        LinkedIn: <Placeholder text={url} />
      </p>
    );
  }
  return null;
}

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-border pb-16 pt-28 md:pb-28 md:pt-40">
          <Container>
            <p className="text-xs font-medium uppercase tracking-wide text-accent-text">Team</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl">
              The people you&apos;ll work with.
            </h1>
            <p className="mt-6 max-w-xl text-[18px] text-body">
              You talk to the engineers who build your software, from the first call to launch and support.
            </p>
          </Container>
        </section>

        <Reveal>
          <Section>
            <Container>
              <ul className="grid gap-5 sm:grid-cols-2">
                {TEAM.map((p) => (
                  <li key={p.slug} className="rounded-2xl border border-border bg-card p-6">
                    {p.photo ? (
                      <Image src={p.photo} alt={p.name} width={80} height={80} className="h-20 w-20 rounded-full object-cover" />
                    ) : (
                      <span aria-hidden className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 text-2xl font-medium text-ink">
                        {initials(p.name)}
                      </span>
                    )}
                    <h2 className="mt-5 text-xl font-semibold tracking-[-0.035em] text-foreground">{p.name}</h2>
                    <p className="mt-1 text-base text-muted-foreground">{p.role}</p>
                    <LinkedIn person={p} />
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        </Reveal>

        <CtaBand source="team" />
      </main>
      <Footer />
    </>
  );
}
