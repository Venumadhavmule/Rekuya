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
  title: "REKUYA — House of Atreyapuram | GI-Tagged Artisanal Pootharekulu",
  description:
    "Paper-thin Konaseema Jaya rice sheets folded by hand over heated earthen kundas with 100% pure cow ghee, organic bellam, and roasted dry fruits. Fresh pan-India & worldwide dispatch.",
  keywords: [
    "Atreyapuram Pootharekulu",
    "GI Tagged Pootharekulu",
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
  themeColor: "#18120E",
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
