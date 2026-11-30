
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import AboutPreview from "@/components/home/AboutPreview";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Web Design & Development Sri Lanka",
  description:
    "ZENORA creates modern, responsive and professional websites for businesses in Sri Lanka. Explore web design, e-commerce and custom web development services.",
  alternates: {
    canonical: "/",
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
