import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import VisibilityReload from "@/components/VisibilityReload";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Samantha Havas — SR Product Designer",
  description: "Senior product designer. Strategy × Design × Code. Open to full-time roles, contract work, and collaborations.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <VisibilityReload />
        {children}
        <Analytics />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
