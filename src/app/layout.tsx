import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NumGy",
  description: "Random Number Guesser",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full w-full">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased h-full w-full`}>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-200 to-blue-200">
          <Navigation />
          <main className="flex flex-col items-center justify-start flex-1 pt-24 w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
