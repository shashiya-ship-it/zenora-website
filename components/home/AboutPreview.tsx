
import Link from "next/link";

const features = [
  "Modern & Responsive Design",
  "User-Friendly Experiences",
  "Creative Digital Solutions",
  "Built Around Your Goals",
];

export default function AboutPreview() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] px-6 py-28"
    >
      <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>
          <p className="mb-4 text-xs font-bold tracking-[5px] text-blue-500">
            ABOUT ZENORA
          </p>

          <h2
            id="about-heading"
            className="text-4xl font-black leading-tight md:text-6xl"
          >
            Turning Ideas Into
            <span className="mt-2 block text-blue-500">
              Digital Reality.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400">
            ZENORA is a web design and development brand focused on
            creating modern digital experiences for businesses in
            Sri Lanka. We combine creative design, modern technology
            and user-friendly solutions to build professional websites
            that help businesses establish their online presence and
            connect with more customers.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/15 text-sm text-blue-400"
                >
                  ✓
                </span>

                <span className="text-sm text-gray-300">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="mt-10 inline-flex rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Discover ZENORA →
          </Link>
        </div>

        {/* RIGHT VISUAL */}
        <div
          aria-hidden="true"
          className="relative flex min-h-[400px] items-center justify-center"
        >
          <div className="absolute h-72 w-72 rounded-full border border-blue-500/20 md:h-96 md:w-96" />

          <div className="absolute h-60 w-60 rounded-full border border-blue-500/10 md:h-80 md:w-80" />

          <div className="relative flex h-64 w-64 flex-col items-center justify-center rounded-[40px] border border-blue-500/30 bg-gradient-to-br from-blue-600/25 via-[#0B1730] to-[#050B18] shadow-2xl shadow-blue-900/30 md:h-80 md:w-80">

            <span className="text-9xl font-black tracking-tighter">
              Z<span className="text-blue-500">.</span>
            </span>

            <p className="mt-4 text-center text-xs font-bold tracking-[4px] text-gray-400">
              BUILDING DIGITAL
              <br />
              EXPERIENCES
            </p>
          </div>

          <div className="absolute bottom-3 left-0 rounded-2xl border border-white/10 bg-[#0B1730] px-5 py-4 shadow-xl">
            <p className="text-xs text-gray-500">Our Mission</p>
            <p className="mt-1 text-sm font-bold text-white">
              Ideas Into Reality
            </p>
          </div>

          <div className="absolute right-0 top-3 rounded-2xl border border-blue-500/20 bg-[#0B1730] px-5 py-4 shadow-xl">
            <p className="text-xs text-gray-500">Our Standard</p>
            <p className="mt-1 text-sm font-bold text-blue-400">
              Quality First
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
