import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { safeJsonLd, personSchema } from "@/lib/jsonld";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspreetsingh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jaspreet Singh — Full-Stack Systems Engineer",
    template: "%s | Jaspreet Singh",
  },
  description:
    "Full-stack systems engineer specializing in scalable architectures, CI/CD pipelines, and AI integration. Building production-grade systems from ERP platforms to AI-powered applications.",
  keywords: [
    "full-stack developer India",
    "Next.js developer",
    "systems engineer",
    "Flutter developer",
    "DevOps engineer",
    "AI integration",
    "React developer",
    "TypeScript",
    "Jaspreet Singh",
  ],
  authors: [{ name: "Jaspreet Singh", url: SITE_URL }],
  creator: "Jaspreet Singh",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Jaspreet Singh — Full-Stack Systems Engineer",
    locale: "en_US",
    url: "/",
    title: "Jaspreet Singh — Full-Stack Systems Engineer",
    description:
      "Full-stack systems engineer specializing in scalable architectures, CI/CD pipelines, and AI integration.",
    images: [{ url: "/jaspreetsingh.jpeg", width: 800, height: 800, alt: "Jaspreet Singh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — Full-Stack Systems Engineer",
    description:
      "Full-stack systems engineer specializing in scalable architectures, CI/CD pipelines, and AI integration.",
    images: ["/jaspreetsingh.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = safeJsonLd(personSchema(SITE_URL));

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <div className="scanline" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
