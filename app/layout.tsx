import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import SiteAssistant from "@/components/assistant/SiteAssistant";
import { safeJsonLd, personSchema, websiteSchema } from "@/lib/jsonld";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jaspreet Singh — Full-Stack Developer & Founder",
    template: "%s | Jaspreet Singh",
  },
  description:
    "Full-stack developer and founder with 7+ years building production-grade SaaS, ERP systems, mobile apps, and AI-powered software. Available for remote roles and technology partnerships.",
  keywords: [
    // Identity
    "Jaspreet Singh", "Jaspreet Singh developer", "Jaspreet Singh full-stack",
    // Role
    "full-stack developer India", "software developer India",
    "full-stack developer Punjab", "software developer Punjab",
    "full-stack developer Hoshiarpur",
    // Capabilities
    "SaaS developer India", "ERP developer India", "mobile app developer India",
    "AI developer India", "Flutter developer India", "Next.js developer India",
    "business automation developer India",
    // Hire intent
    "hire full-stack developer India", "remote software developer India",
    "technology partner India",
  ],
  authors: [{ name: "Jaspreet Singh", url: SITE_URL }],
  creator: "Jaspreet Singh",
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    siteName: "Jaspreet Singh — Full-Stack Developer & Founder",
    locale: "en_US",
    url: "/",
    title: "Jaspreet Singh — Full-Stack Developer & Founder",
    description:
      "Full-stack developer and founder building production-grade web, mobile, SaaS, and business systems for companies in India and worldwide.",
    images: [
      {
        url: "/jaspreetsingh.jpeg",
        width: 800,
        height: 800,
        alt: "Jaspreet Singh — Full-Stack Developer & Founder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — Full-Stack Developer & Founder",
    description:
      "Full-stack developer and founder with 7+ years building SaaS, ERP, mobile apps, and AI software.",
    images: ["/jaspreetsingh.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Restores an explicit theme choice before hydration; otherwise CSS follows the OS setting. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        {/* Person schema — sitewide */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(personSchema(SITE_URL)) }}
        />
        {/* WebSite schema — enables sitelinks search box */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteSchema(SITE_URL)) }}
        />
        <div className="scanline" aria-hidden="true" />
        {children}
        <SiteAssistant />
      </body>
    </html>
  );
}
