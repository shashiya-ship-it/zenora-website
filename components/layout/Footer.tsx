
import Link from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030813] px-6 pt-20 pb-8">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <h2 className="text-4xl font-black tracking-[4px]">
                ZENO<span className="text-blue-500">RA</span>
              </h2>

              <p className="mt-2 text-[9px] font-semibold tracking-[4px] text-gray-500">
                WEB DESIGN & DEVELOPMENT
              </p>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-gray-400">
              Building modern websites and digital experiences
              that help businesses establish their online presence
              and move forward.
            </p>

            <p className="mt-7 text-xs font-bold tracking-[3px] text-blue-500">
              YOUR VISION. OUR CREATION.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-white">
              QUICK LINKS
            </h3>

            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-gray-400 transition hover:translate-x-1 hover:text-blue-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-7 text-sm font-bold tracking-wider text-white">
              GET IN TOUCH
            </h3>

            <p className="text-sm leading-8 text-gray-400">
              Have a project in mind?
              <br />
              Let's create something great together.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Contact Us →
            </Link>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center md:flex-row">
          <p className="text-xs text-gray-500">
            © 2026 ZENORA. All Rights Reserved.
          </p>

          <p className="text-[10px] font-semibold tracking-[3px] text-gray-600">
            DESIGN · DEVELOP · DELIVER
          </p>
        </div>

      </div>
    </footer>
  );
}
