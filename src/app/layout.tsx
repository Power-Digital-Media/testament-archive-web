import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "greek"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://testamentarchive.org"),
  title: {
    default:
      "The Testament Archive | Historical & Archaeological Documentary Series",
    template: "%s | The Testament Archive",
  },
  description:
    "An evidence-first historical documentary series investigating the first-century Mediterranean world through excavated inscriptions, papyri, numismatics, and transparent epistemic grading.",
  openGraph: {
    title: "The Testament Archive — Historical & Archaeological Documentary Series",
    description:
      "Season 1, Episode 01: 'Before Paul: The Making of Saul of Tarsus.' Explore our five-tier evidentiary charter, cleared archaeological vault, and academic collaboration standards.",
    url: "https://testamentarchive.org",
    siteName: "The Testament Archive",
    images: [
      {
        url: "/media/og-testament-archive.jpg",
        width: 1200,
        height: 630,
        alt: "The Testament Archive — Papyrus 46 (P.Mich.inv. 6238) Documentary Portal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Testament Archive",
    description:
      "Evidence-first historical documentary series on the first-century Mediterranean world.",
    images: ["/media/og-testament-archive.jpg"],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CreativeWorkSeries",
  name: "The Testament Archive",
  url: "https://testamentarchive.org",
  description:
    "Historical and archaeological documentary series examining first-century texts, inscriptions, papyri, and Greco-Roman and Second Temple Jewish history.",
  producer: {
    "@type": "Organization",
    name: "Power Digital Media LLC",
    url: "https://powerdigitalmedia.org",
    email: "damein@testamentarchive.org",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jackson",
      addressRegion: "MS",
      addressCountry: "US",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-obsidian text-parchment">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
