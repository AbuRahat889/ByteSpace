import Image from "next/image";
import logo from "@/assets/logo.png";

const links = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Creators", href: "/creators" },
];

export function Navbar() {
  return (
    <div className="bg-[#0033e6]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 text-white ">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[95px_95px]"
        />
        <Image
          src={logo}
          alt="Logo"
          width={100}
          height={100}
          className="w-32"
        />

        <nav aria-label="Main" className="hidden gap-8 text-sm md:flex">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              className={
                i === 0 ? "font-medium" : "text-white/80 hover:text-white"
              }
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-sm text-white/80">
          <a href="/signin" className="hover:text-white">
            Sign In
          </a>
          <a href="/join" className="hover:text-white">
            Join Us
          </a>
          <button aria-label="Cart" className="text-white">
            <svg
              width="18"
              height="20"
              viewBox="0 0 18 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M2 6h14l-1 12H3L2 6Z" strokeLinejoin="round" />
              <path d="M6 8V5a3 3 0 0 1 6 0v3" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>
    </div>
  );
}
