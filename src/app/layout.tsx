import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
});

const siteUrl = "https://okbventures.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OKB Ventures | Venture Capital",
    template: "%s | OKB Ventures",
  },
  description: "A multi-stage venture fund investing in transformative companies that impact Oklahoma and beyond. Building tomorrow's legacy through strategic investments in technology, infrastructure, and community.",
  keywords: [
    "venture capital",
    "Oklahoma",
    "investment fund",
    "startup funding",
    "seed stage",
    "growth equity",
    "technology investment",
    "infrastructure",
    "OKB Ventures",
    "Jessy Artman",
  ],
  authors: [{ name: "Jessy Artman" }],
  creator: "OKB Ventures",
  publisher: "OKB Ventures",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "OKB Ventures",
    title: "OKB Ventures | Venture Capital",
    description: "A multi-stage venture fund investing in transformative companies that impact Oklahoma and beyond.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OKB Ventures",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OKB Ventures",
    description: "A multi-stage venture fund investing in transformative companies that impact Oklahoma and beyond.",
    creator: "@okbventures",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${cinzel.variable} antialiased bg-white text-black`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
