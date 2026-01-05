import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AIAssistant from "@/components/ai/AIAssistant";
import { AIAssistantProvider } from "@/components/ai/AIAssistantContext";
import AccessibilitySettings from "@/components/accessibility/AccessibilitySettings";
import { AccessibilityProvider } from "@/lib/hooks/useAccessibility";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Noor - AI-Powered Educational Platform",
  description: "Illuminating every student's path to success with AI Cho'lpon",
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
        <AccessibilityProvider>
          <AIAssistantProvider>
            <main id="main-content">
              {children}
            </main>
            <AIAssistant />
            <AccessibilitySettings />
          </AIAssistantProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
