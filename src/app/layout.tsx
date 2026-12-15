import type { Metadata } from "next";
import "modern-normalize/modern-normalize.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "PsyConnect",
  description: "Find your perfect psychologist online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
