import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

import { siteConfig } from "@/data/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { BracketCursor } from "@/components/layout/BracketCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/**
 * Headlines. The brand sheet names Helvetica Neue Black, which only Apple
 * devices have; Inter Tight is the closest web font. Inter carries body copy.
 */
const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});

/** The bracket cursor. Stands in for Menlo, which is Mac-only. */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-jetbrains",
});

const title = "Best IT Training Institute in Chennai | Dream Placers Academy";

/** Kept under 160 characters so Google shows it whole. */
const description =
  "IT training institute in Chennai near Velachery and Tambaram. Full-stack, testing, DevOps, data and UI/UX courses with real projects and placement support.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  applicationName: siteConfig.name,
  keywords: [
    "best IT training institute in Chennai",
    "IT training institute",
    "software training institute Chennai",
    "IT courses with placement",
    "full stack developer course Chennai",
    "DevOps training Chennai",
    "manual testing course Chennai",
    "automation testing course Chennai",
    "data analyst course Chennai",
    "AI and machine learning course Chennai",
  ],
  authors: [{ name: siteConfig.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: { google: siteConfig.googleSiteVerification },
  category: "education",
  other: {
    // Legacy geo tags. Minor signals today, but harmless and still parsed by
    // some local directories and aggregators.
    "geo.region": "IN-TN",
    "geo.position": `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
    "geo.placename": "Chennai, Tamil Nadu",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable}`}>
      {/*
        suppressHydrationWarning: browser extensions (Grammarly, password
        managers, etc.) inject attributes like data-gr-ext-installed into
        <body> before React hydrates. That mismatch is real but harmless —
        this only suppresses the warning for body's own attributes, not its
        children, so a genuine hydration bug in the tree still surfaces.
      */}
      <body className="on-light antialiased" suppressHydrationWarning>
        {/* Entrance animations start hidden; show everything if JS never runs. */}
        <noscript>
          <style>{`[style*="opacity:0"],.will-reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-panel focus:px-5 focus:py-3 focus:text-sm focus:text-fg"
        >
          Skip to content
        </a>

        <SmoothScrollProvider>
          <ScrollProgress />
          <BracketCursor />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
          <ScrollToTopButton />
          <MobileActionBar />
        </SmoothScrollProvider>

        <script
          type="application/ld+json"
          // Structured data is generated from our own config, never user input.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd(), websiteJsonLd()]),
          }}
        />
      </body>
    </html>
  );
}
