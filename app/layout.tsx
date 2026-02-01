import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NailColorHub - Find Your Perfect Nail Color | AI Skin Tone Matcher",
  description:
    "Discover nail colors that perfectly complement your skin tone. Free AI-powered tool recommends shades for any occasion. No signup required.",
  keywords:
    "nail color matcher, nail polish for skin tone, best nail color, nail color recommendation, AI nail color",
  openGraph: {
    title: "Find Your Perfect Nail Color in 10 Seconds",
    description: "AI-powered nail color recommendations based on your skin tone. Free forever.",
    url: "https://nailcolorhub.com",
    siteName: "NailColorHub",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NailColorHub - AI Nail Color Matcher",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Your Perfect Nail Color in 10 Seconds",
    description: "AI-powered nail color recommendations based on your skin tone. Free forever.",
    images: ["/og-image.jpg"],
  },
  other: {
    "pinterest-rich-pin": "true",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
