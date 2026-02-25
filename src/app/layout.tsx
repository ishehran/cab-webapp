import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";

import { TopNav } from "@/shared/layout/top-nav";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CAT TOWN",
  description: "Gamified CAT prep platform",
  icons: {
    icon: "/logo/cat-town-logo-favicon.ico",
    shortcut: "/logo/cat-town-logo-favicon.ico",
    apple: "/logo/cat-town-logo-main.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} font-ui antialiased`}>
        <TopNav />
        {children}
      </body>
    </html>
  );
}
