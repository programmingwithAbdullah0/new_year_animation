import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Happy New Year 2026 | Ultra-Modern Animation",
  description: "Viral-worthy 2026 New Year celebration with glassmorphism, neon plasma glows, and 3D particle systems. Built with Next.js 15 and Framer Motion.",
  keywords: ["New Year 2026", "Happy New Year", "Animation", "Motion Graphics", "Next.js", "Framer Motion"],
  authors: [{ name: "Motion Design Studio" }],
  openGraph: {
    title: "Happy New Year 2026 | Ultra-Modern Animation",
    description: "Experience the future with this stunning 2026 New Year animation featuring cutting-edge motion graphics.",
    type: "website",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: "#0a0a23",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎉</text></svg>" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
