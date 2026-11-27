
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { splashBootScript } from "@/lib/splash-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Comprehensive | Learning Intelligence",
  description:
    "An intelligent, customizable learning management platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        <script dangerouslySetInnerHTML={{ __html: splashBootScript }} />
        {children}
      </body>
    </html>
  );
}
