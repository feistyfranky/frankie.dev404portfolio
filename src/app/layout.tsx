import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF9F6",
  colorScheme: "light",
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Frank Kodi — Software Engineer",
  description:
    "Portfolio of Frank Kodi — Software Engineer building fast, reliable web applications with Next.js, React, and TypeScript.",
  keywords: [
    "Frank Kodi",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "React",
    "Node.js"
  ],
  authors: [{ name: "Frank Kodi" }],
  openGraph: {
    type: "website",
    title: "Frank Kodi — Software Engineer",
    description:
      "Full-stack software engineer crafting responsive e-commerce storefronts, CSR portals, and educational platforms.",
    siteName: "Frank Kodi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frank Kodi — Software Engineer",
    description:
      "Full-stack software engineer crafting responsive e-commerce storefronts, CSR portals, and educational platforms.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} scroll-smooth scroll-pt-20 md:scroll-pt-24`}
    >
      <body className="min-h-dvh bg-bg text-text font-sans antialiased flex flex-col selection:bg-accent selection:text-surface">
        {children}
      </body>
    </html>
  );
}
