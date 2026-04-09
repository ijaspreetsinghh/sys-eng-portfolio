import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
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
    default: "Jaspreet Singh — Next.js & Flutter Developer | SaaS · ERP · Mobile Apps",
    template: "%s | Jaspreet Singh",
  },
  description:
    "Full-stack developer with 6+ years shipping multi-tenant SaaS, ERP platforms, and cross-platform Flutter apps. Next.js, TypeScript, PostgreSQL, Supabase. Available for remote work.",
  keywords: [
    // What he's built — most specific, highest intent
    "multi-tenant SaaS developer",
    "ERP developer Next.js",
    "Flutter cross-platform app developer",
    "Next.js PostgreSQL developer",
    "Flutter Supabase developer",
    "AI-powered SaaS developer",
    // Problem-space searches
    "full-stack developer SaaS",
    "full-stack developer ERP system",
    "mobile app developer Flutter",
    "cross-platform app developer",
    "Next.js developer remote",
    "Flutter developer remote",
    // Stack-specific hire searches
    "Next.js TypeScript developer",
    "Supabase developer",
    "PostgreSQL developer",
    "React developer India",
    "Flutter developer India",
    // Name
    "Jaspreet Singh developer",
    "Jaspreet Singh Next.js",
    "Jaspreet Singh Flutter",
  ],
  authors: [{ name: "Jaspreet Singh", url: SITE_URL }],
  creator: "Jaspreet Singh",
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  // Add your Google Search Console verification token here once you have it:
  // verification: { google: "YOUR_GOOGLE_VERIFICATION_TOKEN" },
  openGraph: {
    type: "website",
    siteName: "Jaspreet Singh — Full-Stack Systems Engineer",
    locale: "en_US",
    url: "/",
    title: "Jaspreet Singh — Full-Stack Engineer | Next.js · Flutter · DevOps",
    description:
      "Full-stack systems engineer with 6+ years building production-grade SaaS, ERP, and mobile apps. Available for remote roles globally.",
    images: [
      {
        url: "/jaspreetsingh.jpeg",
        width: 800,
        height: 800,
        alt: "Jaspreet Singh — Full-Stack Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — Full-Stack Engineer for Hire",
    description:
      "Full-stack systems engineer with 6+ years building production-grade SaaS, ERP, and mobile apps. Available for remote roles globally.",
    images: ["/jaspreetsingh.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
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
      </body>
    </html>
  );
}
