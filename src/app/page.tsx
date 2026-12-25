import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { Hero } from "@/components/home/hero";
import { OurWork } from "@/components/home/our-work";
import { WhatWeBuild } from "@/components/home/what-we-build";
import { HowItWorks } from "@/components/home/how-it-works";
import { HomeFaq } from "@/components/home/home-faq";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Reveal>
          <OurWork />
        </Reveal>
        <Reveal>
          <WhatWeBuild />
        </Reveal>
        <Reveal>
          <HowItWorks />
        </Reveal>
        <Reveal>
          <HomeFaq />
        </Reveal>
        <CtaBand source="home-closing" />
      </main>
      <Footer />
    </>
  );
}
