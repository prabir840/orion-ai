import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { NewChatButton } from "@/components/new-chat-button";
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
  title: "Orion AI — Swami Vivekananda University Assistant",
  description:
    "AI-powered assistant for Swami Vivekananda University students and faculty.",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased transition-colors duration-300`}>
        <ThemeProvider>
          {/* Accent bar */}
          <div className="h-0.75 w-full bg-linear-to-r from-indigo-500 via-cyan-400 to-purple-500" />

          {/* Compact frosted-glass header */}
          <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-background/80 border-b border-border/60 shadow-sm transition-colors duration-300">
            <div className="flex justify-between items-center w-full max-w-5xl mx-auto h-14 px-5">
              {/* Brand (left) */}
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.svg"
                  alt="Orion Logo"
                  className="h-8 w-8 rounded-lg object-cover border border-border/50 shadow-sm"
                  draggable="false"
                />
                <span className="text-lg font-bold tracking-tight select-none bg-linear-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">
                  Orion AI
                </span>
              </div>
              {/* Actions (right) */}
              <div className="flex items-center gap-2">
                <NewChatButton />
                <ThemeToggle />
              </div>
            </div>
          </header>
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
