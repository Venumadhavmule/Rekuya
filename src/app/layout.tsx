import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rekuya | Atreyapuram Pootharekulu and Gift Boxes",
  description:
    "Discover Andhra's paper-thin Pootharekulu, follow the craft from clay kunda to gift box, and explore twelve flavors from classic bellam to modern fillings.",
  keywords: [
    "Atreyapuram Pootharekulu",
    "REKUYA",
    "Bellam Pootharekulu",
    "Dry Fruit Pootharekulu",
    "Luxury Indian Mithai Gifting",
    "Corporate Diwali Hampers",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#391215",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF6EE] text-[#231710] antialiased">
        <noscript>
          <style>{`.gsap-reveal-init{opacity:1!important;visibility:visible!important;}`}</style>
        </noscript>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
