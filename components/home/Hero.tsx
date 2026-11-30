
import Link from "next/link";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[85vh] items-center overflow-hidden px-6 py-24"
    >
      {/* Background Effects */}
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            WEB DESIGN & DEVELOPMENT
          </div>

          <h1
            id="hero-heading"
            className="text-5xl font-black leading-tight tracking-tight md:text-7xl"
          >
            WEB DESIGN
            <span className="mt-2 block text-blue-500">
              & DEVELOPMENT
            </span>
            <span className="mt-4 block text-3xl font-bold text-white md:text-4xl">
              YOUR VISION. OUR CREATION.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            ZENORA creates modern, professional and responsive websites
            for businesses in Sri Lanka. From business websites and
            e-commerce stores to custom web solutions, we help your
            business build a strong online presence and grow with confidence.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-blue-600 px-8 py-4 text-center font-bold transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Start Your Project →
            </Link>

            <Link
              href="/portfolio"
              className="rounded-full border border-white/20 px-8 py-4 text-center font-bold transition hover:border-blue-500 hover:text-blue-400"
            >
              View Our Work
            </Link>
          </div>

          <p className="mt-14 text-xs font-bold tracking-[4px] text-gray-600">
            DESIGN · DEVELOP · DELIVER
          </p>
        </div>

        {/* Right Visual */}
        <div
          aria-hidden="true"
          className="relative flex min-h-[350px] items-center justify-center md:min-h-[480px]"
        >
          <div className="absolute h-72 w-72 rounded-full border border-blue-500/20 md:h-96 md:w-96" />

          <div className="absolute h-60 w-60 rounded-full border border-blue-400/10 md:h-80 md:w-80" />

          <div className="relative flex h-64 w-64 items-center justify-center rounded-[40px] border border-blue-400/30 bg-gradient-to-br from-blue-600/30 to-[#08152B] shadow-2xl shadow-blue-900/40 md:h-80 md:w-80">
            <span className="text-9xl font-black tracking-tighter text-white md:text-[150px]">
              Z<span className="text-blue-500">.</span>
            </span>
          </div>

          <div className="absolute bottom-5 left-0 rounded-xl border border-white/10 bg-[#0B1730]/90 px-5 py-4 shadow-xl">
            <p className="text-xs text-gray-400">Our Focus</p>
            <p className="mt-1 font-bold text-white">Digital Excellence</p>
          </div>

          <div className="absolute right-0 top-8 rounded-xl border border-white/10 bg-[#0B1730]/90 px-5 py-4 shadow-xl">
            <p className="text-xs text-gray-400">Our Approach</p>
            <p className="mt-1 font-bold text-blue-400">Creative Solutions</p>
          </div>
        </div>

      </div>
    </section>
  );
}
