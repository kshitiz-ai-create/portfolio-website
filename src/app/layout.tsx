import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Providers } from "@/components/providers";
import { Preloader } from "@/components/layout/preloader";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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
    "Kshitiz Khandelwal designs and builds AI automation systems for sales, legal, voice, CRM and content work — taking repetitive tasks off your team.",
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
      "AI systems that take repetitive work off your team — sales, legal, voice, CRM and content automation.",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Kshitiz Khandelwal — AI Automation Specialist" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kshitiz Khandelwal — AI Automation Specialist",
    description:
      "AI systems that take repetitive work off your team — sales, legal, voice, CRM and content automation.",
    images: ["/og.svg"],
  },
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07090c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geist.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans">
        <Providers>
          <SmoothScroll />
          <Preloader />
          <div className="page-bg" aria-hidden>
            <div className="page-bg__aurora" />
            <div className="page-bg__grid" />
          </div>
          <div className="grain" aria-hidden />
          {children}
        </Providers>
      </body>
    </html>
  );
}
