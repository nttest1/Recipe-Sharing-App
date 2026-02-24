import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Recipe Sharing Platform",
  description: "Share and discover recipes. Upload your favorites and browse by category.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen bg-stone-50 text-stone-900`}
      >
        <header className="border-b border-stone-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <a href="/" className="text-xl font-semibold text-stone-800">
              Recipe Share
            </a>
            <div className="flex items-center gap-4">
              <a
                href="/recipes"
                className="text-sm font-medium text-stone-600 hover:text-stone-900"
              >
                Browse
              </a>
              <a
                href="/login"
                className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
              >
                Sign in
              </a>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
