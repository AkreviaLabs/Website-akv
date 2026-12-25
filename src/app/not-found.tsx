import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <Section className="border-b-0 pt-32 pb-20 md:pt-44 md:pb-28 min-h-[70vh] flex flex-col justify-center">
          <Container>
            <Reveal>
              <h1 className="text-balance text-6xl font-semibold tracking-[-0.035em] md:text-8xl text-foreground">
                404
              </h1>
              <p className="mt-6 max-w-md text-balance text-base text-muted-foreground md:text-lg">
                The page you are looking for does not exist or has been moved.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-6 py-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent-text hover:text-accent-text w-fit"
              >
                &larr; Back to Home
              </Link>
            </Reveal>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
