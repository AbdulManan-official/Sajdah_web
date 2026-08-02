import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sajdah - Your Complete Islamic Companion",
  description: "Prayer Times, Holy Quran, Qibla Finder, Prayer Tracking, Digital Tasbeeh, Daily Duas, Islamic Calendar, and more — all in one beautifully designed app.",
  keywords: ["Sajdah", "Islamic App", "Prayer Times", "Quran", "Qibla Finder", "Prayer Tracking", "Tasbeeh", "Duas", "Islamic Calendar"],
  authors: [{ name: "AM Mobile Apps" }],
  icons: {
    icon: "/assets/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-main antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
