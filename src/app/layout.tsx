import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CalModalInit } from "@/components/CalModalInit";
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
    default: "Syncronates — Digital Growth, Technology & AI Automation Partner",
    template: "%s | Syncronates",
  },
  description:
    "A digital growth and technology partner helping businesses attract customers, build better digital experiences and automate operations.",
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
  alternates: {
    canonical: "/",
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
  openGraph: {
    title: "Syncronates — Digital Growth, Technology & AI Automation Partner",
    description:
      "We bring marketing, technology and automation together to help businesses find more customers, work smarter and build for what's next.",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/hero/hero-reference-monolith.jpg",
        width: 1672,
        height: 941,
        alt: "Syncronates — Digital growth, technology and automation studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syncronates — Digital Growth, Technology & AI Automation Partner",
    description:
      "One integrated team for SEO, AEO, GEO, performance marketing, websites, custom software and workflow automation.",
    images: ["/assets/hero/hero-reference-monolith.jpg"],
  },
};

const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      description: metadata.description,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.siteUrl}/icon.svg`,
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
      description: SITE_CONFIG.tagline,
      inLanguage: "en",
      publisher: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_CONFIG.siteUrl}/#capabilities`,
        "query-input": "required name=search_term_string",
      },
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
        <link rel="preload" as="script" href="https://app.cal.com/embed/embed.js" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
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
          <WebMcpInit />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
