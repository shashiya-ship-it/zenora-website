
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import AboutPreview from "@/components/home/AboutPreview";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ContactCTA from "@/components/home/ContactCTA";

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
