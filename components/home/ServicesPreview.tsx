
import Link from "next/link";

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Website Development",
    description:
      "Professional, mobile-friendly and responsive business websites designed to build your online presence and help your business grow in Sri Lanka.",
    tags: ["Responsive", "Modern UI"],
  },
  {
    number: "02",
    icon: "🛒",
    title: "E-Commerce Solutions",
    description:
      "Custom e-commerce website development to help businesses showcase products, manage online stores and reach more customers.",
    tags: ["Online Stores", "Secure"],
  },
  {
    number: "03",
    icon: "✦",
    title: "UI / UX Design",
    description:
      "Modern user interface and user experience design focused on creating attractive, accessible and easy-to-use digital experiences.",
    tags: ["Creative", "User Friendly"],
  },
  {
    number: "04",
    icon: "⚙",
    title: "Custom Web Solutions",
    description:
      "Tailor-made web development solutions built around your business requirements, ideas and unique digital goals.",
    tags: ["Custom Built", "Flexible"],
  },
];

export default function ServicesPreview() {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative overflow-hidden px-6 py-28"
    >
      <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
              WHAT WE DO
            </p>

            <h2
              id="services-heading"
              className="text-4xl font-black md:text-6xl"
            >
              Our <span className="text-blue-500">Services.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
              ZENORA offers professional website development, e-commerce
              solutions, UI/UX design and custom web development services
              to help businesses in Sri Lanka build a strong digital presence.
            </p>
          </div>

          <Link
            href="/services"
            className="text-sm font-bold text-blue-400 transition hover:text-white"
          >
            Explore All Services →
          </Link>
        </div>

        {/* Service Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.number}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 transition duration-500 hover:-translate-y-3 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20"
            >
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-600/0 blur-3xl transition duration-500 group-hover:bg-blue-600/20" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-3xl text-blue-400 transition duration-500 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white"
                  >
                    {service.icon}
                  </div>

                  <span className="text-sm font-bold text-gray-600">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-10 min-h-[56px] text-xl font-bold leading-7 text-white">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-[105px] text-sm leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 h-px w-full bg-white/10">
                  <div className="h-px w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
                </div>

                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-400 transition group-hover:gap-4"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
