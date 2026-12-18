import type { Metadata, Viewport } from "next";
import { Poppins, Sora, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import SiteAssistant from "@/components/assistant/SiteAssistant";
import ContactSheet from "@/components/contact/ContactSheet";
import { safeJsonLd, personSchema, websiteSchema } from "@/lib/jsonld";

// Body copy
const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Headings and display numbers
const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

// Code only (inline code, terminal snippets)
const geistMono = Geist_Mono({
  variable: "--font-code",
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
    default: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
    template: "%s | Jaspreet Singh",
  },
  description:
    "AI Engineer and full-stack developer with 7+ years and 27+ projects delivered: LLM integration, AI assistants and AI workflows, SaaS, web and mobile apps for Indian and international clients. Open to AI Engineer roles and AI projects.",
  keywords: [
    // Identity
    "Jaspreet Singh", "Jaspreet Singh developer", "Jaspreet Singh full-stack",
    // Role
    "AI Engineer India", "AI engineer Punjab", "LLM engineer India", "AI integration developer",
    "Gemini API developer", "OpenAI API developer", "AI workflow automation", "generative AI developer India",
    "full-stack developer India", "software developer India",
    "full-stack developer Punjab", "software developer Punjab",
    "full-stack developer Hoshiarpur",
    // Capabilities
    "SaaS developer India", "ERP developer India", "mobile app developer India",
    "AI developer India", "Flutter developer India", "Next.js developer India",
    "business automation developer India",
    // Hire intent
    "hire AI engineer India", "hire full-stack developer India", "remote software developer India",
    "technology partner India",
  ],
  authors: [{ name: "Jaspreet Singh", url: SITE_URL }],
  creator: "Jaspreet Singh",
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    siteName: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
    locale: "en_US",
    url: "/",
    title: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
    description:
      "AI Engineer and full-stack developer building AI assistants, AI workflows, SaaS, web and mobile products for clients in India and worldwide.",
    images: [
      {
        url: "/jaspreetsingh.png",
        width: 800,
        height: 800,
        alt: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — AI Engineer & Full-Stack Developer",
    description:
      "AI Engineer and full-stack developer: 27+ projects across AI workflows, SaaS, web and mobile.",
    images: ["/jaspreetsingh.png"],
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
      className={`${poppins.variable} ${sora.variable} ${geistMono.variable} h-full antialiased`}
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
        {children}
        <SiteAssistant />
        <ContactSheet />
      </body>
    </html>
  );
}
