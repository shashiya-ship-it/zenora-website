
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Design Portfolio | ZENORA Sri Lanka",
  description:
    "Explore the ZENORA portfolio featuring business websites, e-commerce stores, education platforms and modern digital experiences.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
