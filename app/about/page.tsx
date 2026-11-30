
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About Us | Web Design & Development",
  description:
    "Learn about ZENORA, our creative approach, values and commitment to building modern websites and digital experiences for businesses in Sri Lanka.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    number: "01",
    title: "Creativity",
    description:
      "We transform ideas into unique and engaging digital experiences.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Quality",
    description:
      "We focus on clean design, reliable development and attention to detail.",
    icon: "◇",
  },
  {
    number: "03",
    title: "Innovation",
    description:
      "We use modern technologies to build better digital solutions.",
    icon: "⚡",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050B18] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-bold tracking-[5px] text-blue-500">
            GET TO KNOW US
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            About
            <span className="text-blue-500"> ZENORA.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            We create modern digital experiences that help
            businesses build their online presence, connect
            with customers and grow with confidence.
          </p>

          <p className="mt-10 text-xs font-bold tracking-[4px] text-gray-600">
            YOUR VISION. OUR CREATION.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
              OUR STORY
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              Ideas Into
              <span className="block text-blue-500">
                Digital Reality.
              </span>
            </h2>

            <p className="mt-8 text-base leading-8 text-gray-400">
              ZENORA is focused on creating professional websites
              and digital solutions for modern businesses.
              We believe a great website is more than just
              a design. It is an important part of a brand's
              identity and growth.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-400">
              Our approach combines creativity, thoughtful
              design and modern web technologies to create
              experiences that make a lasting impression.
            </p>

            <Link
              href="/services"
              className="mt-9 inline-flex rounded-full bg-blue-600 px-8 py-4 font-bold transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Explore Our Services →
            </Link>
          </div>

          <div className="relative flex min-h-[400px] items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full border border-blue-500/20 md:h-96 md:w-96" />

            <div className="absolute h-60 w-60 rounded-full border border-blue-500/10 md:h-80 md:w-80" />

            <div className="relative flex h-64 w-64 flex-col items-center justify-center rounded-[40px] border border-blue-500/30 bg-gradient-to-br from-blue-600/30 to-[#0B1730] shadow-2xl shadow-blue-900/40 md:h-80 md:w-80">
              <h3 className="text-9xl font-black">
                Z<span className="text-blue-500">.</span>
              </h3>

              <p className="mt-4 text-center text-xs font-bold tracking-[4px] text-gray-400">
                BUILDING DIGITAL
                <br />
                EXPERIENCES
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
              WHAT DRIVES US
            </p>

            <h2 className="text-4xl font-black md:text-6xl">
              Our Core <span className="text-blue-500">Values.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400">
              The principles behind every digital experience
              we create.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.number}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-900/20"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-3xl text-blue-400 transition group-hover:bg-blue-600 group-hover:text-white">
                    {value.icon}
                  </span>

                  <span className="text-sm font-bold text-gray-600">
                    {value.number}
                  </span>
                </div>

                <h3 className="mt-9 text-2xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] border border-blue-500/30 bg-gradient-to-br from-blue-700/30 to-[#0B1730] px-7 py-20 text-center md:px-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />

          <div className="relative">
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-400">
              LET'S CREATE TOGETHER
            </p>

            <h2 className="text-4xl font-black md:text-6xl">
              Have a Vision?
              <span className="block text-blue-400">
                Let's Build It.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-300">
              Have an idea for your next website?
              Let's turn it into a professional digital experience.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex rounded-full bg-blue-600 px-9 py-4 font-bold transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Start Your Project →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
