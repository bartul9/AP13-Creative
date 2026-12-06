import type React from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CardSpotlight } from "@/components/card-spotlight";
import { AIBackground, SignalField } from "@/components/ai-background";

// AP13 assistant widget (served by the ap13-core console). Set to "off" to hide it.
const assistantUrl = process.env.NEXT_PUBLIC_ASSISTANT_URL ?? "https://ap13-console.vercel.app";

const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ap13.dev"),
  title: {
    default: "AP13 — AI Integrations & Automation Studio",
    template: "%s | AP13",
  },
  description:
    "AP13 builds AI integrations, AI agents and workflow automation that connect large language models to your tools, data and processes, shipped to production.",
  keywords: [
    "AP13",
    "Luka Bartulović",
    "AI integration",
    "AI automation",
    "AI agents",
    "LLM integration",
    "RAG knowledge assistant",
    "AI chatbot development",
    "workflow automation",
    "AI development",
    "web development",
    "UI UX design",
    "custom software",
    "startup development partner",
  ],
  applicationName: "AP13",
  authors: [{ name: "Luka Bartulović" }],
  creator: "AP13",
  publisher: "AP13",
  category: "Artificial Intelligence",
  alternates: {
    canonical: "https://ap13.dev/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ap13.dev/",
    title: "AP13 — AI Integrations & Automation Studio",
    description:
      "AI integrations, agents and automation that work inside your business. Built and shipped by AP13.",
    siteName: "AP13",
    images: [
      {
        url: "https://ap13.dev/og.jpg",
        width: 1200,
        height: 630,
        alt: "AP13: AI that works inside your business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AP13 — AI Integrations & Automation Studio",
    description:
      "AI integrations, agents and automation that work inside your business.",
    images: ["https://ap13.dev/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "mHiSsF-vFFPSGIBj9qYP8K0ErznmxILmn2J-RmMgPsc",
  },
  appleWebApp: {
    title: "AP13",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* reveals are only hidden once JS is known to run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "AP13",
              url: "https://ap13.dev/",
              logo: "https://ap13.dev/ap13-logo-512.png",
              sameAs: ["https://www.linkedin.com/company/ap13-dev/"],
            }),
          }}
        />
        {/* WebSite (nice-to-have) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "AP13",
              url: "https://ap13.dev/",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://ap13.dev/?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <AIBackground />
        <Navigation />
        <main id="main" className="relative">
          {children}
          <SignalField />
        </main>
        <Footer />
        <Analytics />
        <CardSpotlight />
        {assistantUrl !== "off" && (
          <Script src={`${assistantUrl}/widget.js`} strategy="lazyOnload" data-color="#0a7f99" />
        )}
      </body>
    </html>
  );
}
