
"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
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
            LET'S CONNECT
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Contact <span className="text-blue-500">ZENORA.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Looking for professional website design or web
            development in Sri Lanka? Tell us about your project
            and let's create something amazing together.
          </p>

          <p className="mt-10 text-xs font-bold tracking-[4px] text-gray-600">
            YOUR VISION. OUR CREATION.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section
        aria-labelledby="contact-information-heading"
        className="px-6 pb-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT INFORMATION */}
          <div>
            <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
              GET IN TOUCH
            </p>

            <h2
              id="contact-information-heading"
              className="text-4xl font-black leading-tight md:text-5xl"
            >
              Let's Start
              <span className="block text-blue-500">
                Your Project.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-gray-400">
              Whether you need a business website, an e-commerce
              store, UI / UX design or a custom web solution,
              ZENORA is ready to hear about your project.
              Get in touch to discuss your ideas and requirements.
            </p>

            {/* CONTACT CARDS */}
            <div className="mt-10 space-y-5">

              <a
                href="mailto:zenoratechnical@gmail.com"
                aria-label="Email ZENORA at zenoratechnical@gmail.com"
                className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/40"
              >
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl text-blue-400"
                >
                  ✉
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    EMAIL
                  </p>
                  <p className="mt-2 break-all text-sm font-bold text-white">
                    zenoratechnical@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl text-blue-400"
                >
                  ◷
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    PROJECT DISCUSSIONS
                  </p>
                  <p className="mt-2 text-sm font-bold text-white">
                    By appointment
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl text-blue-400"
                >
                  ◈
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    OUR SERVICES
                  </p>
                  <p className="mt-2 text-sm font-bold text-white">
                    Web Design & Development
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">
              <p className="text-sm font-bold text-blue-400">
                YOUR VISION. OUR CREATION.
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Let's turn your next big idea into a
                professional digital experience with ZENORA.
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-10">

            <div className="mb-9">
              <p className="text-xs font-bold tracking-[4px] text-blue-500">
                SEND US A MESSAGE
              </p>

              <h2 className="mt-4 text-3xl font-black">
                Tell Us About Your Project.
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Complete the contact form below to discuss
                your website design or development requirements.
              </p>
            </div>

            <form
              action="https://formsubmit.co/240641c5fbdae3be46c95123f4282d19"
              method="POST"
              className="space-y-6"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Project Inquiry - ZENORA"
              />

              <input
                type="hidden"
                name="_template"
                value="table"
              />

              <input
                type="hidden"
                name="_captcha"
                value="true"
              />

              <input
                type="text"
                name="_honey"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="mb-3 block text-xs font-bold text-gray-300"
                  >
                    Full Name *
                  </label>

                  <input
                    id="full-name"
                    type="text"
                    name="Full Name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#081225] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email-address"
                    className="mb-3 block text-xs font-bold text-gray-300"
                  >
                    Email Address *
                  </label>

                  <input
                    id="email-address"
                    type="email"
                    name="Email Address"
                    required
                    autoComplete="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-white/10 bg-[#081225] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone-number"
                    className="mb-3 block text-xs font-bold text-gray-300"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone-number"
                    type="tel"
                    name="Phone Number"
                    autoComplete="tel"
                    placeholder="+94 XX XXX XXXX"
                    className="w-full rounded-xl border border-white/10 bg-[#081225] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service-required"
                    className="mb-3 block text-xs font-bold text-gray-300"
                  >
                    Service Required *
                  </label>

                  <select
                    id="service-required"
                    name="Service Required"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-white/10 bg-[#081225] px-5 py-4 text-sm text-gray-300 outline-none transition focus:border-blue-500"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Website Development</option>
                    <option>E-Commerce Solutions</option>
                    <option>UI / UX Design</option>
                    <option>Custom Web Solutions</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="estimated-budget"
                  className="mb-3 block text-xs font-bold text-gray-300"
                >
                  Estimated Budget
                </label>

                <select
                  id="estimated-budget"
                  name="Estimated Budget"
                  defaultValue=""
                  className="w-full rounded-xl border border-white/10 bg-[#081225] px-5 py-4 text-sm text-gray-300 outline-none transition focus:border-blue-500"
                >
                  <option value="" disabled>
                    Select your budget
                  </option>
                  <option>Below LKR 15,000</option>
                  <option>LKR 15,000 - 30,000</option>
                  <option>LKR 30,000 - 50,000</option>
                  <option>LKR 50,000 - 100,000</option>
                  <option>Above LKR 100,000</option>
                  <option>Not decided yet</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="project-details"
                  className="mb-3 block text-xs font-bold text-gray-300"
                >
                  Project Details *
                </label>

                <textarea
                  id="project-details"
                  name="Project Details"
                  required
                  rows={6}
                  placeholder="Tell us about your project, ideas and requirements..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#081225] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Submit Message →
              </button>

              <p className="text-center text-xs text-gray-500">
                We look forward to hearing about your project.
              </p>

            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 text-xs font-bold tracking-[5px] text-blue-500">
            LET'S BUILD SOMETHING GREAT
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Your Idea.
            <span className="block text-blue-500">
              Our Expertise.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400">
            Every successful website project starts with a
            conversation. Contact ZENORA and let's make
            your idea happen.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
