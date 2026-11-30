
import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="px-6 py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] border border-blue-500/30 bg-gradient-to-br from-[#102B58] via-[#0B1730] to-[#050B18] px-7 py-20 text-center md:px-16 md:py-28">

        {/* Background Effects */}
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />

        <div className="relative mx-auto max-w-3xl">

          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-xs font-bold tracking-[3px] text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            LET'S WORK TOGETHER
          </div>

          <h2 className="text-4xl font-black leading-tight md:text-7xl">
            Have an Idea?
            <span className="mt-3 block text-blue-400">
              Let's Build It.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-gray-300 md:text-base">
            Every great digital experience starts with an idea.
            Tell us about your vision and let's turn it into
            something extraordinary.
          </p>

          <div className="mt-11 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-blue-600 px-9 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
            >
              Start Your Project →
            </Link>

            <Link
              href="/portfolio"
              className="rounded-full border border-white/20 px-9 py-4 font-bold text-white transition duration-300 hover:border-blue-400 hover:text-blue-400"
            >
              Explore Our Work
            </Link>
          </div>

          <p className="mt-12 text-[10px] font-bold tracking-[5px] text-gray-500">
            YOUR VISION. OUR CREATION.
          </p>

        </div>
      </div>
    </section>
  );
}
