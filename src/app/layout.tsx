import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CalModalInit } from "@/components/CalModalInit";
import { CleanUrlInit } from "@/components/CleanUrlInit";
import { CookieConsent } from "@/components/CookieConsent";
import { WebMcpInit } from "@/components/WebMcpInit";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Cincronates | Digital Growth, Web, Software & AI Automation",
    template: "%s | Cincronates",
  },
  description:
    "Cincronates is a digital growth, web engineering, and AI automation partner helping startups, local businesses, and agencies grow with clear pricing.",
  keywords: [
    "digital growth agency",
    "SEO AEO GEO agency",
    "performance marketing",
    "web development consultancy",
    "AI business automation",
    "n8n workflow automation",
    "B2B digital systems",
    "white-label technology partner",
  ],
  authors: [{ name: SITE_CONFIG.authorName, url: `${SITE_CONFIG.siteUrl}/about` }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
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
    google: "GCUD7JweGksRMXJGSlrutk6gm1U21SiO8TpOJ9dFLcE",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/cincronates-logo.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Cincronates | Digital Growth, Web, Software & AI Automation",
    description:
      "Cincronates brings marketing, web engineering, custom software, and n8n automation together under one roof with transparent pricing.",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/hero/hero-reference-monolith.webp",
        width: 1672,
        height: 941,
        alt: "Cincronates — Digital growth, technology and automation studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@cincronates",
    creator: "@cincronates",
    title: "Cincronates | Digital Growth, Web, Software & AI Automation",
    description:
      "Cincronates: one integrated team for SEO, AEO, GEO, performance marketing, websites, custom software, and workflow automation.",
    images: ["/assets/hero/hero-reference-monolith.webp"],
  },
};

const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
      alternateName: ["Cincronates Agency", "Cincronates Digital"],
      url: SITE_CONFIG.siteUrl,
      description: metadata.description,
      email: SITE_CONFIG.contactEmailPlaceholder,
      brand: {
        "@type": "Brand",
        name: SITE_CONFIG.brandName,
      },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.siteUrl}/cincronates-logo.svg`,
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Place", name: "Europe" },
        { "@type": "Country", name: "Australia" },
        { "@type": "Country", name: "India" },
      ],
      knowsAbout: [
        "Search Engine Optimization (SEO)",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "Performance Marketing",
        "Website Development",
        "Custom Software Development",
        "n8n Workflow Automation",
        "AI Business Automation",
        "Video Editing & Graphic Design",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE_CONFIG.contactEmailPlaceholder,
        url: `${SITE_CONFIG.siteUrl}/contact`,
        availableLanguage: ["English"],
      },
      ...(SITE_CONFIG.sameAs.length > 0 ? { sameAs: SITE_CONFIG.sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.brandName,
      alternateName: ["Cincronates Agency", "Cincronates Digital"],
      description: SITE_CONFIG.tagline,
      inLanguage: "en",
      publisher: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://app.cal.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://app.cal.com" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Cincronates LLM Context" />
        <meta property="article:published_time" content={SITE_CONFIG.datePublished} />
        <meta property="article:modified_time" content={SITE_CONFIG.dateModified} />
        <JsonLd data={siteGraph} />
      </head>
      <body className="min-h-screen flex flex-col bg-theme-light text-theme-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[4px] focus:bg-theme-dark focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-champagne focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <CalModalInit />
          <CleanUrlInit />
          <WebMcpInit />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
