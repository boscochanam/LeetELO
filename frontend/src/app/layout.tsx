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
  title: "LeetELO",
  description: "Competitive LeetCode ranking and performance tracking protocol.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0B0E11] text-white min-h-screen relative overflow-x-hidden`}
      >
        {/* Ambient Background */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#7B61FF]/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#00FF94]/10 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
          <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-[#FF4655]/5 blur-[100px] rounded-full animate-pulse [animation-delay:4s]" />
        </div>
        {children}
      </body>
    </html>
  );
}
