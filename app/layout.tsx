import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "@/components/Providers";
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
  title: "Skill Radar",
  description: "Hard skills self-assessment tool",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <style>{`
          :root {
            --bg: #FAFAF8;
            --bg-alt: #FFFBF8;
            --text: #0F0F0F;
            --text-secondary: #666;
            --text-tertiary: #999;
            --border: #E5E3E0;
            --accent: #00A8E8;
          }
          :root.dark {
            --bg: #1a1a1a;
            --bg-alt: #242424;
            --text: #f5f5f5;
            --text-secondary: #b3b3b3;
            --text-tertiary: #808080;
            --border: #333;
            --accent: #00A8E8;
          }
        `}</style>
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
