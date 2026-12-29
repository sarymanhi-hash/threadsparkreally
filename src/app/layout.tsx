import type { Metadata } from "next";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://threadspark.kumirealms.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Threadspark | Continuity tracking for series authors",
    template: "%s | Threadspark",
  },
  description:
    "Threadspark builds a story bible from your manuscripts and flags continuity errors: healed injuries, vanished items, secrets a character shouldn't know yet. Early prototype for series authors.",
  keywords: [
    "fiction continuity",
    "story bible",
    "series authors",
    "novel continuity",
    "Threadspark",
    "continuity checker",
  ],
  authors: [
    SITE_CONFIG.founder.linkedIn
      ? { name: SITE_CONFIG.founder.name, url: SITE_CONFIG.founder.linkedIn }
      : { name: SITE_CONFIG.founder.name },
  ],
  creator: SITE_CONFIG.founder.name,
  openGraph: {
    title: "Threadspark | Continuity tracking for series authors",
    description:
      "Threadspark builds a story bible from your manuscripts and flags continuity errors: healed injuries, vanished items, secrets a character shouldn't know yet. Early prototype for series authors.",
    url: siteUrl,
    siteName: "Threadspark",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Threadspark — Continuity tracking for series authors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Threadspark | Continuity tracking for series authors",
    description:
      "Threadspark builds a story bible from your manuscripts and flags continuity errors for series authors.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-brand-void text-slate-200 antialiased selection:bg-brand-violet/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
