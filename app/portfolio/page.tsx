
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const projects = [
  {
    number: "01",
    title: "Business Websites",
    category: "Business",
    description:
      "Professional business website concepts designed to establish a strong online presence, showcase services and connect businesses with customers.",
    label: "BUSINESS SOLUTIONS",
    color: "from-blue-600/40 to-cyan-500/10",
  },
  {
    number: "02",
    title: "Education Platforms",
    category: "Education",
    description:
      "Digital education platform concepts designed to support online learning, organize educational content and improve the learning experience.",
    label: "EDUCATION",
    color: "from-purple-600/40 to-blue-500/10",
  },
  {
    number: "03",
    title: "E-Commerce Stores",
    category: "E-Commerce",
    description:
      "Modern e-commerce website concepts featuring attractive product displays and user-friendly online shopping experiences.",
    label: "SHOP ONLINE",
    color: "from-cyan-600/40 to-blue-500/10",
  },
  {
    number: "04",
    title: "Corporate Websites",
    category: "Business",
    description:
      "Clean corporate website concepts designed to present company information, services and brand identity professionally.",
    label: "CORPORATE",
    color: "from-indigo-600/40 to-blue-500/10",
  },
  {
    number: "05",
    title: "Learning Dashboards",
    category: "Education",
    description:
      "Student and educator dashboard concepts designed to organize learning resources and provide a clear digital interface.",
    label: "LEARNING",
    color: "from-violet-600/40 to-cyan-500/10",
  },
  {
    number: "06",
    title: "Online Storefronts",
    category: "E-Commerce",
    description:
      "Online storefront concepts with simple navigation and organized product displays to make browsing easier for customers.",
    label: "ONLINE STORE",
    color: "from-blue-600/40 to-purple-500/10",
  },
];

const categories = ["All", "Business", "Education", "E-Commerce"];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main className="min-h-screen bg-[#050B18] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">
        <div
          aria-hidden="true"
          className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]"
        />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-bold tracking-[5px] text-blue-500">
            OUR CREATIVE WORK
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Our <span className="text-blue-500">Portfolio.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Explore ZENORA's website design concepts and digital
            solution examples, including business websites,
            education platforms and e-commerce experiences.
          </p>

          <p className="mt-10 text-xs font-bold tracking-[4px] text-gray-600">
            IMAGINE · CREATE · INSPIRE
          </p>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section
        aria-labelledby="portfolio-heading"
        className="px-6 pb-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
                DESIGN CONCEPTS
              </p>

              <h2
                id="portfolio-heading"
                className="text-4xl font-black md:text-5xl"
              >
                Website <span className="text-blue-500">Examples.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
                Discover different website design categories and
                digital solutions that can be created to match
                your business requirements.
              </p>
            </div>

            {/* CATEGORY FILTER */}
            <div
              className="flex flex-wrap gap-2"
              aria-label="Filter portfolio concepts by category"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`rounded-full border px-5 py-2.5 text-xs font-bold transition duration-300 ${
                    activeCategory === category
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-blue-500/50 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* PROJECT CARDS */}
          <div
            aria-live="polite"
            className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.number}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-900/20"
              >
                {/* PREVIEW */}
                <div
                  aria-hidden="true"
                  className={`relative overflow-hidden bg-gradient-to-br ${project.color} p-5`}
                >
                  <div className="rounded-xl border border-white/10 bg-[#081225] p-3 shadow-2xl transition duration-500 group-hover:scale-[1.03]">
                    <div className="flex items-center gap-1.5 border-b border-white/10 pb-3">
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="h-2 w-2 rounded-full bg-yellow-400" />
                      <span className="h-2 w-2 rounded-full bg-green-400" />
                      <div className="ml-3 h-4 flex-1 rounded-md bg-white/5" />
                    </div>

                    <div className="py-8 text-center">
                      <p className="text-[9px] font-bold tracking-[4px] text-blue-400">
                        {project.label}
                      </p>

                      <p className="mt-5 text-xl font-black">
                        CREATE SOMETHING
                        <span className="block text-blue-400">
                          AMAZING.
                        </span>
                      </p>

                      <div className="mx-auto mt-5 h-2 w-3/4 rounded-full bg-white/10" />
                      <div className="mx-auto mt-2 h-2 w-1/2 rounded-full bg-white/10" />

                      <div className="mx-auto mt-7 w-fit rounded-full bg-blue-600 px-5 py-2 text-[9px] font-bold">
                        DESIGN CONCEPT
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-12 rounded-lg bg-blue-500/20" />
                      <div className="h-12 rounded-lg bg-white/5" />
                      <div className="h-12 rounded-lg bg-blue-500/10" />
                    </div>
                  </div>

                  <span className="absolute right-8 top-8 rounded-full border border-white/20 bg-[#050B18]/80 px-3 py-1 text-[9px] font-bold">
                    {project.number}
                  </span>
                </div>

                {/* DETAILS */}
                <div className="p-7">
                  <p className="text-[10px] font-bold tracking-[3px] text-blue-500">
                    {project.category.toUpperCase()}
                  </p>

                  <h3 className="mt-3 text-xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-6 h-px bg-white/10" />

                  <p className="mt-5 text-xs font-semibold tracking-wider text-gray-500">
                    ZENORA DIGITAL SOLUTIONS
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="py-16 text-center text-gray-400">
              No website concepts found in this category.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Let's Create
            <span className="block text-blue-500">
              Something Amazing.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400">
            Looking for a professional website for your business?
            Tell ZENORA about your ideas and let's create a
            digital experience that matches your goals.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex rounded-full bg-blue-600 px-9 py-4 font-bold transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Start Your Project →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
