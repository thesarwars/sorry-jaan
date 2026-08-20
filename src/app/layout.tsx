import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Dancing_Script } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

const hand = Dancing_Script({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "I'm Sorry, Jaan",
  description:
    "An apology I couldn't fit into a text message, so I built it a page instead.",
};

export const viewport: Viewport = {
  themeColor: "#140a10",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${hand.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
