import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000412",
  colorScheme: "dark",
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
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark scroll-smooth scroll-pt-20 md:scroll-pt-24`}
    >
      <body className="min-h-dvh bg-[#000412] text-[#E8EEF2] antialiased flex flex-col selection:bg-accent selection:text-[#000412]">
        {children}
      </body>
    </html>
  );
}
