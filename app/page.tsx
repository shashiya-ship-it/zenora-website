
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import AboutPreview from "@/components/home/AboutPreview";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Web Design Sri Lanka | Professional Website Development - ZENORA",

  description:
    "Looking for a professional web developer in Sri Lanka? ZENORA creates modern business websites, e-commerce stores and custom web solutions to grow your business online.",

  keywords: [
    "Web Design Sri Lanka",
    "Website Development Sri Lanka",
    "Web Developer Sri Lanka",
    "Professional Website Design",
    "Business Website Development",
    "E-Commerce Website Sri Lanka",
    "Custom Web Development",
    "ZENORA",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "ZENORA | Professional Web Design & Development Sri Lanka",
    description:
      "Build your online presence with ZENORA. Modern websites, e-commerce solutions and custom web development for businesses in Sri Lanka.",
    url: "https://zenora-website-one.vercel.app/",
    siteName: "ZENORA",
    type: "website",
    locale: "en_US",
  },
};

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-[#050B18] text-white">
        <Navbar />
        <Hero />
        <ServicesPreview />
        <AboutPreview />
        <PortfolioPreview />
        <ContactCTA />
        <Footer />
      </main>
    </>
  );
}
