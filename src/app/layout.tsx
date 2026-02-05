import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MockFrame — Device Mockup Generator",
  description:
    "Upload a screenshot, wrap it in a beautiful device mockup. iPhone, MacBook, iPad, Android, Browser — all client-side, no uploads to servers.",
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
