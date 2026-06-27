import type { Metadata } from "next";
import { Playfair_Display, Lora, Space_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Run Your Business on Autopilot — The 10 AI Tools That Replace a Full Team",
  description:
    "Stop working 20+ hours a week on tasks AI can do for you. Get the e-book that teaches small business owners to automate marketing, sales, customer service, and operations with 10 AI tools.",
  keywords: [
    "AI tools for business",
    "business automation",
    "small business AI",
    "automate marketing",
    "Claude AI",
    "Zapier automation",
    "AI e-book",
  ],
  openGraph: {
    title: "Run Your Business on Autopilot",
    description:
      "The 10 AI Tools That Replace a Full Team — without hiring anyone. 35-page e-book + 50 copy-paste prompts.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Run Your Business on Autopilot e-book cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Run Your Business on Autopilot",
    description:
      "The 10 AI Tools That Replace a Full Team — without hiring anyone.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${lora.variable} ${spaceMono.variable} bg-bg text-cream font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
