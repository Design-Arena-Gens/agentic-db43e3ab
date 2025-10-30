import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Car Sales | Find Your Dream Car",
  description: "Browse our extensive collection of quality pre-owned and new vehicles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
