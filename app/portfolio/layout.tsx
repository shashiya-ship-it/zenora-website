
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Design Portfolio in Sri Lanka | ZENORA",
  description:
    "Explore ZENORA's website design portfolio featuring business website concepts, e-commerce solutions, education platforms and modern digital experiences.",
  keywords: [
    "Website Design Portfolio Sri Lanka",
    "Web Development Portfolio",
    "Business Website Designs",
    "E-Commerce Website Design",
    "Education Website Development",
    "ZENORA Portfolio",
  ],
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Website Design Portfolio | ZENORA Sri Lanka",
    description:
      "Explore website design and development examples across business, e-commerce and education categories by ZENORA.",
    url: "https://zenora-website-one.vercel.app/portfolio",
    siteName: "ZENORA",
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
