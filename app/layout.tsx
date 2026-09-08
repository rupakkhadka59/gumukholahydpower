import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import PublicChrome from "@/components/layout/PublicChrome";

// Space Grotesk — geometric sans for headings (engineering / technical confidence)
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Inter — humanist sans for body copy (dense FAQ / investor content)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Gumukhola Bhayakure Hydropower Limited",
    default: "Gumukhola Bhayakure Hydropower Limited | Clean & Renewable Energy",
  },
  icons: {
    icon: "/logo.webp",
  },
  description:
    "Powering the region with clean, renewable hydropower. Dedicated to environmental responsibility and engineering excellence.",
  keywords: [
    "Hydropower",
    "Renewable Energy",
    "Gumukhola Bhayakure Hydropower Limited",
    "Clean Energy",
    "Sustainability",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
