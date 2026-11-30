
import Link from "next/link";

const projects = [
  {
    number: "01",
    title: "Business Websites",
    category: "BUSINESS SOLUTIONS",
    description:
      "Professional and responsive business websites designed to build brand credibility and strengthen your online presence.",
    color: "from-blue-600/40 to-cyan-500/10",
    label: "BUSINESS",
  },
  {
    number: "02",
    title: "Education Platforms",
    category: "EDUCATION",
    description:
      "Modern educational websites and digital learning platforms designed to make online learning more accessible.",
    color: "from-purple-600/40 to-blue-500/10",
    label: "EDUCATION",
  },
  {
    number: "03",
    title: "E-Commerce Stores",
    category: "ONLINE COMMERCE",
    description:
      "Professional e-commerce websites that help businesses showcase products and create better online shopping experiences.",
    color: "from-cyan-600/40 to-blue-500/10",
    label: "SHOP ONLINE",
  },
];

export default function PortfolioPreview() {
  return (
    <section
      aria-labelledby="portfolio-heading"
      className="px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
              OUR WORK
            </p>

            <h2
              id="portfolio-heading"
              className="text-4xl font-black md:text-6xl"
            >
              Featured <span className="text-blue-500">Projects.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
              Explore the website design and development solutions
              created by ZENORA, including business websites,
              education platforms and modern e-commerce stores.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="text-sm font-bold text-blue-400 transition hover:text-white"
          >
            View All Projects →
          </Link>
        </div>

        {/* Project Cards */}
        <div className="grid gap-7 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-500 hover:-translate-y-2 hover:border-blue-500/40"
            >
              {/* Website Preview */}
              <div
                aria-hidden="true"
                className={`relative overflow-hidden bg-gradient-to-br ${project.color} p-5`}
              >
                <div className="rounded-xl border border-white/10 bg-[#081225] p-3 shadow-2xl transition duration-500 group-hover:scale-[1.03]">

                  {/* Browser Header */}
                  <div className="flex items-center gap-1.5 border-b border-white/10 pb-3">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                    <span className="h-2 w-2 rounded-full bg-green-400" />

                    <div className="ml-3 h-4 flex-1 rounded-md bg-white/5" />
                  </div>

                  {/* Website Content */}
                  <div className="py-7 text-center">
                    <p className="text-[9px] font-bold tracking-[4px] text-blue-400">
                      {project.label}
                    </p>

                    <p className="mt-4 text-xl font-black text-white">
                      CREATE SOMETHING
                      <span className="block text-blue-400">AMAZING.</span>
                    </p>

                    <div className="mx-auto mt-5 h-2 w-3/4 rounded-full bg-white/10" />
                    <div className="mx-auto mt-2 h-2 w-1/2 rounded-full bg-white/10" />

                    <div className="mx-auto mt-6 w-fit rounded-full bg-blue-600 px-5 py-2 text-[9px] font-bold text-white">
                      EXPLORE MORE →
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-12 rounded-lg bg-blue-500/20" />
                    <div className="h-12 rounded-lg bg-white/5" />
                    <div className="h-12 rounded-lg bg-blue-500/10" />
                  </div>
                </div>

                <span className="absolute right-8 top-8 rounded-full border border-white/20 bg-[#050B18]/80 px-3 py-1 text-[9px] font-bold text-white">
                  {project.number}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-7">
                <p className="text-[10px] font-bold tracking-[3px] text-blue-500">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-6 h-px bg-white/10" />

                <p className="mt-5 text-xs font-semibold text-gray-500">
                  ZENORA DIGITAL SOLUTIONS
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
