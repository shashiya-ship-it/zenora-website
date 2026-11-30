
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Website Design Pricing & Packages in Sri Lanka | ZENORA",
  description:
    "Explore ZENORA website design and development packages in Sri Lanka. Compare Starter, Business and Premium website packages starting from LKR 15,000.",
  keywords: [
    "Website Design Pricing Sri Lanka",
    "Website Development Packages Sri Lanka",
    "Affordable Website Design",
    "Business Website Packages",
    "Website Design Cost Sri Lanka",
    "ZENORA Pricing",
  ],
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Website Design Pricing & Packages | ZENORA",
    description:
      "Compare professional website development packages by ZENORA, starting from LKR 15,000.",
    url: "https://zenora-website-one.vercel.app/pricing",
    siteName: "ZENORA",
    type: "website",
  },
};

const packages = [
  {
    number: "01",
    name: "Starter Website",
    subtitle: "For individuals and small projects",
    price: "15,000",
    description:
      "A clean and professional website to establish your online presence and help your business get started.",
    features: [
      "Up to 3 Pages",
      "Responsive Design",
      "Modern UI",
      "Contact Form",
      "Basic SEO Setup",
      "Social Media Links",
    ],
    popular: false,
  },
  {
    number: "02",
    name: "Business Website",
    subtitle: "For growing businesses",
    price: "30,000",
    description:
      "A complete business website designed to present your services, build customer trust and attract potential customers.",
    features: [
      "Up to 6 Pages",
      "Premium Responsive Design",
      "Custom UI Design",
      "Contact Form",
      "Basic SEO Setup",
      "Social Media Integration",
      "Google Maps Integration",
      "Speed Optimization",
    ],
    popular: true,
  },
  {
    number: "03",
    name: "Premium Website",
    subtitle: "For advanced business needs",
    price: "50,000",
    description:
      "A tailored website experience with additional design options and custom features for your business requirements.",
    features: [
      "Up to 10 Pages",
      "Premium Custom Design",
      "Advanced UI / UX",
      "Advanced Contact Forms",
      "SEO-Friendly Structure",
      "Social Media Integration",
      "Google Maps Integration",
      "Performance Optimization",
      "Custom Features",
      "Priority Support",
    ],
    popular: false,
  },
];

const faqs = [
  {
    question: "Can I request a custom website package?",
    answer:
      "Yes. If your website has specific requirements, we can discuss a custom solution and provide pricing based on the project scope.",
  },
  {
    question: "How long does website development take?",
    answer:
      "The development timeline depends on the number of pages, features and complexity of your project. We will discuss an estimated delivery time before starting.",
  },
  {
    question: "Can I update my website later?",
    answer:
      "Yes. Future website updates, design changes and additional features can be discussed separately according to your requirements.",
  },
  {
    question: "Are domain and hosting included in the packages?",
    answer:
      "Domain registration and hosting costs are separate unless they are specifically included in your project agreement.",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#050B18] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-bold tracking-[5px] text-blue-500">
            SIMPLE & TRANSPARENT
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Website <span className="text-blue-500">Pricing.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Explore affordable website design and development
            packages in Sri Lanka. Choose a professional website
            solution that matches your business goals and budget.
          </p>

          <p className="mt-10 text-xs font-bold tracking-[4px] text-gray-600">
            QUALITY · VALUE · RESULTS
          </p>
        </div>
      </section>

      {/* PACKAGES */}
      <section
        aria-labelledby="packages-heading"
        className="px-6 pb-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
              OUR PACKAGES
            </p>

            <h2
              id="packages-heading"
              className="text-4xl font-black md:text-5xl"
            >
              Find Your <span className="text-blue-500">Perfect Plan.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Compare our website development packages and find
              the right starting point for your project.
            </p>
          </div>

          <div className="grid items-stretch gap-7 lg:grid-cols-3">
            {packages.map((item) => (
              <article
                key={item.number}
                className={`relative flex flex-col rounded-3xl border p-8 transition duration-500 hover:-translate-y-2 md:p-9 ${
                  item.popular
                    ? "border-blue-500/60 bg-gradient-to-b from-blue-600/15 to-[#0B1730] shadow-2xl shadow-blue-900/20"
                    : "border-white/10 bg-white/[0.03] hover:border-blue-500/40"
                }`}
              >
                {item.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-5 py-2 text-[10px] font-bold tracking-wider text-white shadow-lg shadow-blue-600/30">
                    MOST POPULAR
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold tracking-[3px] text-blue-400">
                    PACKAGE {item.number}
                  </p>

                  <span className="text-sm font-bold text-gray-600">
                    ZENORA
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-black">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  {item.subtitle}
                </p>

                <div className="mt-8">
                  <p className="text-xs text-gray-500">
                    Starting from
                  </p>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-sm font-bold text-blue-400">
                      LKR
                    </span>

                    <span className="text-5xl font-black tracking-tight">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-2 text-[10px] text-gray-500">
                    One-time starting price
                  </p>
                </div>

                <p className="mt-7 min-h-[72px] text-sm leading-7 text-gray-400">
                  {item.description}
                </p>

                <div className="my-7 h-px bg-white/10" />

                <p className="mb-5 text-xs font-bold tracking-[2px] text-white">
                  WHAT'S INCLUDED
                </p>

                <ul className="flex flex-1 flex-col gap-4">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-300"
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

                <Link
                  href={`/contact?package=${encodeURIComponent(item.name)}`}
                  aria-label={`Choose the ${item.name} package`}
                  className={`mt-9 block rounded-full px-6 py-4 text-center text-sm font-bold transition duration-300 hover:-translate-y-1 ${
                    item.popular
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500"
                      : "border border-white/20 text-white hover:border-blue-500 hover:text-blue-400"
                  }`}
                >
                  Choose This Package →
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-10 text-center text-xs leading-6 text-gray-500">
            Final website pricing depends on your project requirements.
            Additional features, domain registration and hosting may
            cost extra.
          </p>
        </div>
      </section>

      {/* CUSTOM PROJECT */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
            NEED SOMETHING DIFFERENT?
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Need a <span className="text-blue-500">Custom Solution?</span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-400">
            Have a unique website idea or specific business
            requirements? Contact ZENORA to discuss your project
            and request a custom website development quote.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-full bg-blue-600 px-8 py-4 font-bold transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Request a Custom Quote →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="px-6 py-28"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
              GOT QUESTIONS?
            </p>

            <h2
              id="faq-heading"
              className="text-4xl font-black md:text-5xl"
            >
              Frequently Asked <span className="text-blue-500">Questions.</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/30 md:p-8"
              >
                <div className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="text-sm font-bold text-blue-500"
                  >
                    0{index + 1}
                  </span>

                  <div>
                    <h3 className="text-base font-bold text-white">
                      {faq.question}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
