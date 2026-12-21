import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["500"] });
const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["600"] });

export const metadata: Metadata = {
  title: "BorrowBoard · Lend it. Track it. Get it back.",
  description:
    "The campus lending board. List what you can lend, approve requests, and see what is out, who has it, and when it is due back.",
};

export const viewport: Viewport = { themeColor: "#0C2621", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
