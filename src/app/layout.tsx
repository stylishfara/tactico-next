import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Tactico — Football Tactics Builder",
  description: "Build football formations with 20 EPL teams",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full overflow-hidden antialiased`}
      style={{ touchAction: "manipulation" }}
    >
      <body className="h-full overflow-hidden bg-[#f5f5f5] font-sans">{children}</body>
    </html>
  );
}
