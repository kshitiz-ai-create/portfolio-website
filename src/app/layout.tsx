import type { Metadata, Viewport } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Providers } from "@/components/providers";
import { MouseGlow } from "@/components/primitives/mouse-glow";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://kshitiz-automation.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kshitiz Khandelwal — AI Automation Specialist",
    template: "%s — Kshitiz Khandelwal",
  },
  description:
    "I build AI systems that eliminate repetitive work, automate business operations, and help companies scale faster through intelligent workflows. Production automation across sales, legal, voice, and CRM.",
  keywords: [
    "AI automation",
    "workflow automation",
    "n8n",
    "Make",
    "AI agents",
    "cold outreach automation",
    "Vapi voice assistant",
    "CRM automation",
    "AI automation specialist",
    "AI automation consultancy",
  ],
  authors: [{ name: "Kshitiz Khandelwal" }],
  creator: "Kshitiz Khandelwal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Kshitiz Khandelwal — AI Automation Specialist",
    title: "Kshitiz Khandelwal — AI Automation Specialist",
    description:
      "AI systems that eliminate repetitive work and help companies scale faster.",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Kshitiz Khandelwal — AI Automation Specialist" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kshitiz Khandelwal — AI Automation Specialist",
    description:
      "AI systems that eliminate repetitive work and help companies scale faster.",
    images: ["/og.svg"],
  },
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geist.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans">
        <Providers>
          <SmoothScroll />
          <MouseGlow />
          <div className="grain" />
          <div className="page-bg" aria-hidden />
          {children}
        </Providers>
      </body>
    </html>
  );
}
