"use client";

import { Menu, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Creators", href: "/creator-profile" },
];

export function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDrawerOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="bg-[#0033e6] relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[95px_95px]"
      />
      <header className="relative z-40 mx-auto flex max-w-6xl items-center justify-between px-4 py-5 text-white sm:px-6 sm:py-8">
        <Image
          src={logo}
          alt="Logo"
          width={100}
          height={100}
          className="w-24 sm:w-32"
          loading="eager"
        />

        <nav aria-label="Main" className="hidden gap-8 text-sm md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              prefetch={false}
              className={
                pathname === l.href
                  ? "font-medium text-white"
                  : "text-white/80 hover:text-white"
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm text-white/80 sm:gap-5">
          <div className="hidden items-center gap-5 sm:flex">
            <Link prefetch={false} href="/sign-in" className="hover:text-white">
              Sign In
            </Link>
            <Link prefetch={false} href="/sign-up" className="hover:text-white">
              Join Us
            </Link>
          </div>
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
          <button
            type="button"
            aria-label={
              isDrawerOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isDrawerOpen}
            onClick={() => setIsDrawerOpen((open) => !open)}
            className="rounded-md p-2 text-white transition hover:bg-white/10 sm:hidden"
          >
            {isDrawerOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </header>

      <div
        aria-hidden={!isDrawerOpen}
        onClick={() => setIsDrawerOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 sm:hidden ${
          isDrawerOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />
      <aside
        aria-label="Mobile navigation"
        aria-hidden={!isDrawerOpen}
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[min(320px,86vw)] flex-col bg-[#0029b8] px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 ease-out sm:hidden max-h-screen overflow-y-auto ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsDrawerOpen(false)}
          className="absolute right-5 top-5 rounded-md p-2 text-white transition hover:bg-white/10"
        >
          <X className="size-6" />
        </button>
        <nav aria-label="Mobile main" className="flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              prefetch={false}
              onClick={() => setIsDrawerOpen(false)}
              className={`border-b border-white/15 px-2 py-4 text-base ${
                pathname === link.href
                  ? "font-semibold text-[#ccff00]"
                  : "text-white/90"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-3 border-white/15 pt-6 text-sm">
          <Link
            prefetch={false}
            href="/cart"
            onClick={() => setIsDrawerOpen(false)}
            className="flex items-center gap-3 rounded-lg px-2 py-3 text-white/90 hover:bg-white/10 hover:text-white"
          >
            <ShoppingBag className="size-5" />
            Cart
          </Link>
          <Link
            href="/sign-in"
            prefetch={false}
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg px-2 py-3 text-white/80 hover:bg-white/10 hover:text-white"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            prefetch={false}
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg bg-[#ccff00] px-4 py-3 font-medium text-black"
          >
            Join Us
          </Link>
        </div>
      </aside>
    </div>
  );
}
