import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "@/styles/globals.css";

import { siteConfig } from "@/data/site";
import { organizationJsonLd } from "@/lib/seo";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/** Display face for headings; Inter carries all body copy. */
const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-sora",
});

const title = "Best IT Training Institute in Chennai | Dream Placers Academy";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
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
    description:
      "Job-oriented IT courses in Full-Stack, DevOps, Testing and Data Analytics with real placement support. Learn. Build. Get Placed.",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Job-oriented IT courses in Full-Stack, DevOps, Testing and Data Analytics with real placement support in Chennai.",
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
  category: "education",
  other: {
    // Legacy geo tags. Minor signals today, but harmless and still parsed by
    // some local directories and aggregators.
    "geo.region": "IN-TN",
    "geo.placename": "Chennai, Tamil Nadu",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      {/*
        suppressHydrationWarning: browser extensions (Grammarly, password
        managers, etc.) inject attributes like data-gr-ext-installed into
        <body> before React hydrates. That mismatch is real but harmless —
        this only suppresses the warning for body's own attributes, not its
        children, so a genuine hydration bug in the tree still surfaces.
      */}
      <body className="antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>

        <SmoothScrollProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
          <ScrollToTopButton />
        </SmoothScrollProvider>

        <script
          type="application/ld+json"
          // Structured data is generated from our own config, never user input.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()),
          }}
        />
      </body>
    </html>
  );
}
