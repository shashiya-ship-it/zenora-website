
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050B18]/90 backdrop-blur-xl">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-black tracking-[3px]">
            ZENO<span className="text-blue-500">RA</span>
          </span>

          <span className="text-[9px] font-semibold tracking-[3px] text-gray-500">
            WEB DESIGN & DEVELOPMENT
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-400 transition duration-300 hover:text-blue-400"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP BUTTON */}
        <Link
          href="/contact"
          className="hidden rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500 lg:inline-flex"
        >
          Let's Talk →
        </Link>

        {/* MOBILE MENU */}
        <MobileMenu />

      </nav>
    </header>
  );
}
