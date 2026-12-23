import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "First Win · a budgeting concept",
  description:
    "An unofficial product concept for the EveryDollar budgeting app: a guided first month that ends in a real money win, with a judgment-free way back after falling behind. Not affiliated with Ramsey Solutions. Fictional data.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
