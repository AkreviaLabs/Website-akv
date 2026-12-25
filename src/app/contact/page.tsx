import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactContent } from "@/components/contact-content";
import { site } from "@/data/site";

const title = "Contact";
const description =
  "Book a free 30-minute call with Akrevia, or tell us what's slowing your business down. You'll speak with an engineer, not a salesperson.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
  twitter: { card: "summary_large_image", title, description },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { source } = await searchParams;
  const raw = Array.isArray(source) ? source[0] : source;
  const cleanSource = (raw ?? "").slice(0, 80) || "contact";

  return (
    <>
      <Navbar />
      <main>
        <ContactContent calLink={site.calLink} source={cleanSource} />
      </main>
      <Footer />
    </>
  );
}
