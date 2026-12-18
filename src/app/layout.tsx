import type { Metadata, Viewport } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import localFont from "next/font/local";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// Fonts ship with the repo (Fontsource 5.3.1, latin, variable weight; licences in ./fonts) so a build never
// fetches fonts.googleapis.com. The Bulig worker builds with no route to Google.
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
  fallback: ["Arial"],
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  display: "swap",
  fallback: ["Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jasherchan.truehubsolutions.com"),

  title: "Jasher Joshua Chan | AI Automation Engineer · n8n & Claude",
  description:
    "AI Automation Engineer building production multi-agent systems and end-to-end workflow automation. n8n · Claude · OpenClaw. Operations engineered to run themselves.",

  keywords: [
    "AI Automation Engineer", "Workflow Automation", "n8n", "Claude AI", "Agent Systems",
    "AI Agent Architecture", "Multi-Agent Systems", "Generative AI", "Workflow Engineer",
    "Automation Engineer", "Business Process Automation", "Jasher Chan",
    "Xero Advisor", "QuickBooks ProAdvisor",
  ],

  authors: [{ name: "Jasher Joshua A. Chan" }],

  alternates: {
    canonical: "https://jasherchan.truehubsolutions.com",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },

  openGraph: {
    title: "Jasher Joshua Chan | AI Automation Engineer · n8n & Claude",
    description:
      "I build AI-powered systems that run themselves. n8n · Claude · OpenClaw · Agent Systems. Open to Work & Consulting.",
    url: "https://jasherchan.truehubsolutions.com",
    siteName: "Jasher Joshua A. Chan",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jasher Joshua Chan — AI Automation Engineer · n8n · Claude · Agent Systems",
      },
    ],
    type: "profile",
    locale: "en_PH",
  },

  twitter: {
    card: "summary_large_image",
    title: "Jasher Joshua Chan | AI Automation Engineer · n8n & Claude",
    description:
      "I build AI-powered systems that run themselves. n8n · Claude · OpenClaw · Agent Systems. Open to Work & Consulting.",
    images: ["/og-image.png"],
  },
};

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="min-h-screen font-sans antialiased bg-bg text-text">
        {children}
      </body>
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
    </html>
  );
}
