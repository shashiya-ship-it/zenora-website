
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Web Design & Development Services in Sri Lanka | ZENORA",
  description:
    "Explore ZENORA's website development, e-commerce solutions, UI/UX design and custom web development services for businesses in Sri Lanka.",
  keywords: [
    "Web Design Services Sri Lanka",
    "Website Development Services",
    "E-Commerce Website Development",
    "UI UX Design Sri Lanka",
    "Custom Web Development",
    "Business Website Design",
    "ZENORA Services",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Web Design & Development Services | ZENORA",
    description:
      "Professional website development, e-commerce solutions, UI/UX design and custom web solutions for businesses in Sri Lanka.",
    url: "https://zenora-website-one.vercel.app/services",
    siteName: "ZENORA",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Website Development",
    description:
      "Professional website design and development for businesses that want to establish a strong online presence. We create modern, responsive and user-friendly websites that help visitors understand your brand and services.",
    features: [
      "Business Websites",
      "Landing Pages",
      "Responsive Design",
      "Modern UI",
      "SEO-Friendly Structure",
    ],
    color: "from-blue-600/30 to-cyan-500/10",
  },
  {
    number: "02",
    icon: "🛒",
    title: "E-Commerce Solutions",
    description:
      "E-commerce website solutions designed to showcase products and provide customers with a convenient online shopping experience. Build an online store that supports your business goals.",
    features: [
      "Online Store Design",
      "Product Catalogues",
      "Shopping Cart",
      "Order Management",
      "Mobile-Friendly Shopping",
    ],
    color: "from-purple-600/30 to-blue-500/10",
  },
  {
    number: "03",
    icon: "✦",
    title: "UI / UX Design",
    description:
      "Clean, attractive and user-friendly website interfaces designed to make navigation simple and improve the overall experience for your website visitors.",
    features: [
      "Website UI Design",
      "User Experience",
      "Modern Layouts",
      "Visual Design",
      "Responsive Interfaces",
    ],
    color: "from-cyan-600/30 to-blue-500/10",
  },
  {
    number: "04",
    icon: "⚙",
    title: "Custom Web Solutions",
    description:
      "Custom web development solutions built around your specific ideas and business requirements, from interactive website features to tailored web applications.",
    features: [
      "Custom Web Applications",
      "Business Tools",
      "Interactive Features",
      "Custom Components",
      "Scalable Solutions",
    ],
    color: "from-indigo-600/30 to-blue-500/10",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your ideas, business goals and project requirements before planning the solution.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We plan the website structure and create a modern visual experience suited to your project.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We develop your website with a focus on responsive layouts, functionality and quality.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We test the website and prepare it for launch so visitors can access it across different devices.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#050B18] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-bold tracking-[5px] text-blue-500">
            WHAT WE OFFER
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Our <span className="text-blue-500">Services.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            ZENORA provides website design and development services
            in Sri Lanka, including business websites, e-commerce
            solutions, UI/UX design and custom web development.
            We help turn your ideas into modern online experiences.
          </p>

          <p className="mt-10 text-xs font-bold tracking-[4px] text-gray-600">
            DESIGN · DEVELOP · DELIVER
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section
        aria-labelledby="services-heading"
        className="px-6 pb-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
              OUR EXPERTISE
            </p>

            <h2
              id="services-heading"
              className="text-4xl font-black md:text-5xl"
            >
              Solutions For{" "}
              <span className="text-blue-500">Your Business.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
              Discover our website development and digital design
              services and find the right solution for your next project.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20 md:p-10"
              >
                <div
                  aria-hidden="true"
                  className={`absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br ${service.color} blur-[80px] transition duration-500 group-hover:scale-150`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div
                      aria-hidden="true"
                      className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-3xl text-blue-400 transition duration-500 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white"
                    >
                      {service.icon}
                    </div>

                    <span className="text-sm font-bold text-gray-600">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-9 text-2xl font-black md:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-5 max-w-lg text-sm leading-8 text-gray-400">
                    {service.description}
                  </p>

                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-xs text-blue-400"
                        >
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 h-px bg-white/10">
                    <div className="h-px w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
                  </div>

                  <Link
                    href="/contact"
                    aria-label={`Discuss your ${service.title} project with ZENORA`}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-400 transition-all group-hover:gap-4"
                  >
                    Discuss Your Project →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section
        aria-labelledby="process-heading"
        className="border-y border-white/10 bg-white/[0.02] px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
              HOW WE WORK
            </p>

            <h2
              id="process-heading"
              className="text-4xl font-black md:text-6xl"
            >
              Our Working <span className="text-blue-500">Process.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400">
              A clear process helps us understand your requirements
              and turn your website idea into a finished project.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {processSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#0B1730]/70 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40"
              >
                <p className="text-4xl font-black text-blue-500/50">
                  {step.number}
                </p>

                <h3 className="mt-7 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        aria-labelledby="services-cta-heading"
        className="px-6 py-28"
      >
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] border border-blue-500/30 bg-gradient-to-br from-blue-700/30 to-[#0B1730] px-7 py-20 text-center md:px-16">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]"
          />

          <div className="relative">
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-400">
              START SOMETHING GREAT
            </p>

            <h2
              id="services-cta-heading"
              className="text-4xl font-black md:text-6xl"
            >
              Ready To Build?
              <span className="block text-blue-400">
                Let's Talk.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-300">
              Looking for website design or development services
              in Sri Lanka? Tell ZENORA about your project and
              let's create something great together.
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
