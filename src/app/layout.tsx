import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BSI — Private AI Infrastructure Kits",
  description:
    "Deploy Your Own Private AI Agent in 24 Hours. No Cloud Fees. No Data Leaks. Full Ownership.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-white antialiased">{children}</body>
    </html>
  );
}
