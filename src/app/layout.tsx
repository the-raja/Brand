import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CalModalInit } from "@/components/CalModalInit";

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
  title: {
    default: "Brand — Digital Growth, Technology & AI Automation Partner",
    template: "%s | Brand",
  },
  description:
    "A digital growth and technology partner helping businesses attract customers, build better digital experiences and automate operations.",
  keywords: [
    "digital growth agency",
    "web development consultancy",
    "AI business automation",
    "growth marketing",
    "B2B digital systems",
    "white-label technology partner",
  ],
  openGraph: {
    title: "Brand — Digital Growth, Technology & AI Automation Partner",
    description:
      "We bring marketing, technology and automation together to help businesses find more customers, work smarter and build for what's next.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://app.cal.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://app.cal.com" />
      </head>
      <body className="min-h-screen flex flex-col bg-theme-light text-theme-ink">
        <MotionProvider>
          <CalModalInit />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
