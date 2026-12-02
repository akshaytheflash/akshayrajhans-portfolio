import type { Metadata, Viewport } from "next";
import { Unbounded, Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import { IDENTITY } from "@/lib/data";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(IDENTITY.site),
  title: {
    default: "Akshay Rajhans — Software Engineer",
    template: "%s — Akshay Rajhans",
  },
  description:
    "Software engineering undergraduate building full-stack products, REST APIs, retrieval-augmented search, and cybersecurity tooling. Founder of Resumit AI, former SWE intern at CSIR — National Physical Laboratory.",
  keywords: [
    "Akshay Rajhans",
    "software engineer",
    "full-stack developer",
    "cybersecurity",
    "retrieval augmented generation",
    "New Delhi",
  ],
  authors: [{ name: "Akshay Rajhans", url: IDENTITY.site }],
  creator: "Akshay Rajhans",
  applicationName: "Akshay Rajhans",
  category: "technology",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    url: IDENTITY.site,
    title: "Akshay Rajhans — Software Engineer",
    description:
      "Full-stack systems, retrieval-augmented search, and cybersecurity tooling. Founder of Resumit AI.",
    siteName: "Akshay Rajhans",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Akshay Rajhans — software engineer building retrieval systems, browser-native CAD, and security tooling.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshay Rajhans — Software Engineer",
    description:
      "Full-stack systems, retrieval-augmented search, and cybersecurity tooling.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: IDENTITY.name,
  url: IDENTITY.site,
  jobTitle: IDENTITY.role,
  email: `mailto:${IDENTITY.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
  },
  sameAs: [IDENTITY.github, IDENTITY.x, IDENTITY.linkedin, IDENTITY.leetcode],
  knowsAbout: [
    "Full-stack development",
    "Retrieval-augmented generation",
    "Cybersecurity",
    "Browser-native CAD",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${archivo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="grain min-h-full bg-ink text-bone flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealInit){document.documentElement.classList.remove('js')}},3000)",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }}
        />
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-amber focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.15em] focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <Cursor />
        <Nav />
      </body>
    </html>
  );
}
