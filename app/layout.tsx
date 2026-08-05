import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

import { siteConfig } from "@/data/site";
import { organizationJsonLd } from "@/lib/seo";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

/** One family throughout — weight carries the hierarchy. */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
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
    "software testing course Chennai",
    "data analyst course Chennai",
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
    images: ["/assets/Images/Logo Image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Job-oriented IT courses in Full-Stack, DevOps, Testing and Data Analytics with real placement support in Chennai.",
    images: ["/assets/Images/Logo Image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a192f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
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
