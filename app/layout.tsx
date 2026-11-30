
import type { Metadata } from "next";
import type { ReactNode } from "react";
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
  metadataBase: new URL("https://zenora-website-one.vercel.app"),

  title: {
    default: "ZENORA | Professional Web Design & Development",
    template: "%s | ZENORA",
  },

  description:
    "ZENORA provides professional website design, web development, e-commerce solutions and custom websites for businesses in Sri Lanka.",

  applicationName: "ZENORA",

  keywords: [
    "ZENORA",
    "Web Design Sri Lanka",
    "Website Development Sri Lanka",
    "Web Developer Sri Lanka",
    "Business Website Design",
    "E-Commerce Website Development",
    "Professional Website Design",
  ],

  authors: [{ name: "ZENORA" }],
  creator: "ZENORA",
  publisher: "ZENORA",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "ZENORA | Professional Web Design & Development",
    description:
      "Building digital experiences. Professional websites and e-commerce solutions for your business.",
    url: "https://zenora-website-one.vercel.app",
    siteName: "ZENORA",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "fFBnl3Cb3A57geKtAIy25BSE6v8tYidi5TmfN9ioIcI",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
