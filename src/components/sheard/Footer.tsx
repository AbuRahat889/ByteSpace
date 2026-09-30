import LogoDark from "@/assets/footerLogo.png";
import Image from "next/image";
import Link from "next/link";
export type FooterLinkGroup = {
  title: string;
  links: { label: string; href: string }[];
};

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Featured Courses", href: "/courses?filter=featured" },
      { label: "Featured Categories", href: "/courses" },
      { label: "Business", href: "/courses?category=business" },
      { label: "IT", href: "/courses?category=it-software" },
      { label: "Design", href: "/courses?category=design" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Development", href: "/courses?category=development" },
      { label: "Marketing", href: "/courses?category=marketing" },
      { label: "Photography", href: "/courses?category=photography" },
      { label: "Finance", href: "/courses?category=finance" },
      { label: "Sport", href: "/courses?category=sport" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Become a Creator", href: "/join-creator" },
      { label: "Affiliate Program", href: "/affiliate" },
      { label: "Contact", href: "/contact" },
      { label: "Help", href: "/help" },
      { label: "About", href: "/about" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookies Settings", href: "/cookies" },
];

export default function Footer() {
  return (
    <footer className="bg-white px-6 pt-16 border-t border-gray-200 ">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
          {/* Brand + newsletter */}
          <div>
            <div>
              <Image
                src={LogoDark}
                alt="ByteSpace Logo"
                width={150}
                height={50}
                loading="lazy"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm text-gray-600">
              Stay Up to date with our latest features and releases by joining
              our newsletter.
            </p>
            <div className="mt-6 mb-3">
              <form
                // onSubmit={handleSubmit}
                className="flex max-w-sm flex-col gap-3 sm:flex-row sm:items-center"
              >
                <label htmlFor={"email"} className="sr-only">
                  Email address
                </label>
                <input
                  id={"email"}
                  type="email"
                  required
                  //   onChange={(e) => setEmail(e.target.value)}
                  //   aria-describedby={noteId}
                  placeholder="Enter your email"
                  className="h-11 flex-1 rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#0033e6] "
                />
                <button
                  type="submit"
                  //   disabled={status === "loading"}
                  className="h-11 shrink-0 rounded-full bg-[#ccff00] px-6 text-sm font-medium text-black transition hover:brightness-95 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0033e6]"
                >
                  Search
                </button>
              </form>

              <p className="mt-3 max-w-sm text-[11px] leading-relaxed text-gray-500">
                By subscribing, you agree to our Privacy Policy and consent to
                receive updates from our company.
              </p>
            </div>
          </div>

          {/* Link columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {footerLinkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="sr-only">{group.title}</h3>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        prefetch={false}
                        href={link.href}
                        className="text-sm text-gray-600 hover:text-gray-900"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center gap-4 border-t border-gray-200 py-6 text-xs text-gray-500 sm:flex-row sm:justify-between">
          <p>@ {new Date().getFullYear()} ByteSpace. All rights reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-gray-900">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
