import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SmoothScroll } from "@/components/smooth-scroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MakeIt | AI Automation & Agent Builder",
  description: "Custom AI agents, workflow automations, and intelligent systems built to transform your business. MakeIt is an AI automation agency that delivers real results.",
  keywords: ["MakeIt", "AI Automation", "AI Agents", "Business Automation", "AI Solutions", "Agent Builder"],
  authors: [{ name: "Maan Singh Bais" }],
  openGraph: {
    title: "MakeIt | AI Automation & Agent Builder",
    description: "Custom AI agents and automation systems built to transform your business",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <SmoothScroll>
          {children}
          <Toaster />
        </SmoothScroll>
      </body>
    </html>
  );
}
