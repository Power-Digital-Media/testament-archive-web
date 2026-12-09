import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { buildRootInstitutionGraph } from "@/lib/seoSchema";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "optional",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "optional",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "greek"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "optional",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070a0f",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://testamentarchive.org"),
  title: {
    default:
      "The Testament Archive | Biblical, Historical & Archaeological Research Institution",
    template: "%s | The Testament Archive",
  },
  description:
    "Independent biblical archaeology and historical research institution examining ancient Near Eastern inscriptions, New Testament papyri, and Second Temple Judea.",
  keywords: [
    "The Testament Archive",
    "biblical archaeology",
    "historical reliability of Acts",
    "Second Temple Judaism",
    "New Testament manuscripts",
    "Papyrus 46",
    "Caiaphas ossuary",
    "Pontius Pilate stone",
    "Saul of Tarsus",
    "Paul the Apostle",
    "ancient Near Eastern inscriptions",
    "biblical historical research",
  ],
  authors: [
    {
      name: "The Testament Archive Research Institution",
      url: "https://testamentarchive.org",
    },
  ],
  creator: "The Testament Archive",
  publisher: "The Testament Archive (Power Digital Media LLC)",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/favicon-48x48.png?v=3", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico?v=3"],
  },
  alternates: {
    canonical: "https://testamentarchive.org/",
    types: {
      "text/plain": "https://testamentarchive.org/llms.txt",
      "application/ld+json":
        "https://testamentarchive.org/api-static/ai-citation-graph.json",
    },
  },
  verification: {
    google: "9vHjfb2bQ_eUCk2YIwJRoEgc-l7hCVXl1VWSq9l21Eg",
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
    title:
      "The Testament Archive — Biblical, Historical & Archaeological Research Institution",
    description:
      "Investigate primary inscriptions, ancient papyri, Pleiades/Itiner-e historical maps, peer-audited biblical research claims, and our Unreal Engine 5.8 virtual museum.",
    url: "https://testamentarchive.org/",
    siteName: "The Testament Archive",
    images: [
      {
        url: "https://testamentarchive.org/og/home.jpg",
        secureUrl: "https://testamentarchive.org/og/home.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "The Testament Archive — Biblical, Historical & Archaeological Research Institution",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Testament Archive | Biblical, Historical & Archaeological Research Institution",
    description:
      "Evidence-first biblical, historical, and archaeological research institution, public knowledge base, and 3D virtual museum.",
    images: [
      {
        url: "https://testamentarchive.org/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "The Testament Archive — Biblical, Historical & Archaeological Research Institution",
      },
    ],
  },
  other: {
    "DC.title": "The Testament Archive | Biblical, Historical & Archaeological Research Institution",
    "DC.creator": "The Testament Archive Research Institution",
    "DC.publisher": "The Testament Archive (Power Digital Media LLC)",
    "DC.identifier": "https://testamentarchive.org/",
    "DC.language": "en-US",
    "DC.rights": "https://testamentarchive.org/scholars/",
  },
};

const ROOT_JSON_LD = buildRootInstitutionGraph();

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
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W2L33WKV"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="The Testament Archive — LLM & AI Agent Directory"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="The Testament Archive — Complete LLM Scholarly Corpus"
        />
        <link
          rel="alternate"
          type="application/ld+json"
          href="/api-static/ai-citation-graph.json"
          title="The Testament Archive — Schema.org Knowledge Graph"
        />
        <link
          rel="alternate"
          type="application/json"
          href="/.well-known/ard.json"
          title="The Testament Archive — AI Resource Discovery Manifest (ARD v1.0)"
        />
        <link
          rel="alternate"
          type="application/atom+xml"
          href="/feed.xml"
          title="The Testament Archive — Verified Archaeological & Historical Research Feed"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-obsidian text-parchment">
        <noscript>
          <iframe
            title="Google Tag Manager"
            src="https://www.googletagmanager.com/ns.html?id=GTM-W2L33WKV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ROOT_JSON_LD) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
