import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ramvarnam — The Soul of Indian Rituals | Premium Pooja Essentials",
  description:
    "Discover handcrafted pooja essentials made with devotion, purity, and the finest natural ingredients. Agarbatti, dhoop, havan samagri, pooja kits, camphor, and more. A Ramyad & Sons Udyog Pvt Ltd initiative from Champaran, Bihar.",
  keywords: [
    "pooja essentials",
    "agarbatti",
    "dhoop",
    "havan samagri",
    "pooja kits",
    "camphor",
    "devotional items",
    "Ramvarnam",
    "sacred rituals",
    "Indian pooja items",
  ],
  openGraph: {
    title: "Ramvarnam — The Soul of Indian Rituals",
    description:
      "Premium pooja essentials handcrafted with devotion from Champaran, Bihar.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(cormorant.variable, plusJakarta.variable, "font-sans", geist.variable)}>
      <body className="min-h-screen font-body antialiased">{children}</body>
    </html>
  );
}
