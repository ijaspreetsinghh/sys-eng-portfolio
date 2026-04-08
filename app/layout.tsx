import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jaspreet Singh — Full-Stack Engineer for Hire | Next.js · Flutter · DevOps",
    template: "%s | Jaspreet Singh",
  },
  description:
    "Jaspreet Singh — full-stack systems engineer with 6+ years building production-grade SaaS, ERP, and mobile apps. Available for remote roles. Expert in Next.js, Flutter, TypeScript, PostgreSQL, and AI integration.",
  keywords: [
    // Job-intent queries
    "hire full-stack developer India",
    "full-stack engineer for hire",
    "remote full-stack developer",
    "freelance Next.js developer",
    "freelance Flutter developer",
    // Technology-specific
    "Next.js developer India",
    "Flutter developer India",
    "React developer India",
    "TypeScript developer",
    "Node.js developer",
    "PostgreSQL developer",
    "Supabase developer",
    // Role-specific
    "full-stack systems engineer",
    "SaaS developer",
    "ERP developer",
    "mobile app developer India",
    "DevOps engineer India",
    "AI integration developer",
    // Name
    "Jaspreet Singh developer",
    "Jaspreet Singh engineer",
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
    title: "Jaspreet Singh — Full-Stack Engineer for Hire | Next.js · Flutter · DevOps",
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
