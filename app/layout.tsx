import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Amul Kool | Refreshment That Speaks Luxury",
  description: "Experience the premium rich chocolate and rose indulgence, crafted with the goodness of Amul milk. Pure satisfaction in every sip, with no sugar added.",
  keywords: "Amul, Amul Kool, Chocolate Milk, Sugar Free, Luxury Drink, Premium Dairy, Indian Milk, Healthy Beverage",
  authors: [{ name: "Amul Creative Lab" }],
  openGraph: {
    title: "Amul Kool | Refreshment That Speaks Luxury",
    description: "Experience the premium rich chocolate and rose indulgence. Crafted with the goodness of Amul milk.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col bg-milk-white">
        <SmoothScroll />
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}

