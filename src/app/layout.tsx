import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://akrevia.in"),
  title: {
    default: "Akrevia | Software that makes running your business easier",
    template: "%s | Akrevia",
  },
  description:
    "Akrevia builds websites, apps, automation and custom tools for businesses in India. Tell us the problem and you'll speak with an engineer who works out what to build.",
  keywords: [
    "Akrevia",
    "custom software development India",
    "business automation",
    "website development Delhi",
    "mobile app development India",
    "MVP development",
    "AI for business",
  ],
  authors: [{ name: "Akrevia Labs LLP" }],
  openGraph: {
    title: "Akrevia | Software that makes running your business easier",
    description:
      "Websites, apps, automation and custom tools. You tell us the problem, we work out what to build and build it.",
    url: "https://akrevia.in",
    siteName: "Akrevia",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akrevia | Software that makes running your business easier",
    description:
      "Websites, apps, automation and custom tools. You tell us the problem, we work out what to build and build it.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F8FD",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <div id="top" aria-hidden className="absolute top-0 left-0 h-px w-px" />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
