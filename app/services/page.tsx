
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Web Design & Development Services in Sri Lanka",
  description:
    "Explore ZENORA services including professional website development, e-commerce solutions, UI/UX design and custom web applications for businesses in Sri Lanka.",
  alternates: {
    canonical: "/services",
  },
};

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Website Development",
    description:
      "Professional, modern and responsive websites designed to establish your business online and create a strong first impression.",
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
      "Powerful online stores designed to showcase your products and create a smooth shopping experience for your customers.",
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
      "Clean, attractive and user-friendly interfaces that make your website easier to navigate and enjoyable to use.",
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
      "Tailored digital solutions created around your unique business requirements, ideas and goals.",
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
            From professional websites to custom digital solutions,
            we help turn your ideas into powerful online experiences.
          </p>

          <p className="mt-10 text-xs font-bold tracking-[4px] text-gray-600">
            DESIGN · DEVELOP · DELIVER
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
              OUR EXPERTISE
            </p>

            <h2 className="text-4xl font-black md:text-5xl">
              Solutions For <span className="text-blue-500">Your Business.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
              Explore our digital services and discover how we
              can help bring your next project to life.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.number}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20 md:p-10"
              >
                <div
                  className={`absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br ${service.color} blur-[80px] transition duration-500 group-hover:scale-150`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-3xl text-blue-400 transition duration-500 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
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

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-xs text-blue-400">
                          ✓
                        </span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="mt-9 h-px bg-white/10">
                    <div className="h-px w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
                  </div>

                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-400 transition-all group-hover:gap-4"
                  >
                    Discuss Your Project →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
              HOW WE WORK
            </p>

            <h2 className="text-4xl font-black md:text-6xl">
              Our Working <span className="text-blue-500">Process.</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Discover",
                description: "We understand your ideas, goals and project requirements.",
              },
              {
                number: "02",
                title: "Design",
                description: "We plan the layout and create a modern visual experience.",
              },
              {
                number: "03",
                title: "Develop",
                description: "We build your website with attention to quality and details.",
              },
              {
                number: "04",
                title: "Deliver",
                description: "We test and prepare your website for launch.",
              },
            ].map((step) => (
              <div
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] border border-blue-500/30 bg-gradient-to-br from-blue-700/30 to-[#0B1730] px-7 py-20 text-center md:px-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />

          <div className="relative">
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-400">
              START SOMETHING GREAT
            </p>

            <h2 className="text-4xl font-black md:text-6xl">
              Ready To Build?
              <span className="block text-blue-400">
                Let's Talk.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-300">
              Tell us about your project and let's create
              something amazing together.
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
