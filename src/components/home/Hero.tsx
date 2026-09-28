"use client";
import heroImage from "@/assets/hero/heroImage.webp";
import { useState } from "react";
import frame1 from "@/assets/hero/Frame1.png";
import frame2 from "@/assets/hero/Frame2.png";
import frame3 from "@/assets/hero/Cone.png";
import frame4 from "@/assets/hero/Mask1.png";
import frame5 from "@/assets/hero/Cone2.png";
import Image from "next/image";

const card = "rounded-xl bg-white p-4 shadow-lg text-gray-900";

export function Hero() {
  return (
    <div>
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-0 pt-10 text-center text-white">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
          Get Access to Hundreds Courses Available
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-sm text-white/90 sm:text-base">
          Unlock your creativity, gain valuable knowledge, and grow your
          business with our wide range of courses.
        </p>

        <div className="mt-10">
          <SearchBar />
        </div>

        {/* Visual stage */}
        <div className="relative mx-auto mt-6 h-[420px] w-full max-w-4xl sm:h-[440px]">
          {/* lime half-circle */}

          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-t-full bg-[#ccff00]"
          />

          {/* person */}
          <div className="z-9 relative flex justify-center">
            <Image
              src={heroImage}
              alt="Smiling student with headphones holding a laptop"
              width={1000}
              height={1000}
              priority
              className="h-[441px] w-[578px] z-9999"
            />
          </div>

          {/* floating cards */}
          <CategoryCard className="absolute left-2 top-28 z-20 text-left sm:left-32" />
          <ProgressCard className="absolute right-10 top-36 z-20 text-left sm:right-40" />
          <StudentsCard className="absolute bottom-14 left-10 z-10 text-left sm:left-28" />
        </div>

        {/* decorative shapes (hidden on small screens) */}
        <div aria-hidden className="hidden lg:block">
          <Image
            src={frame1}
            alt=""
            width={100}
            height={100}
            className="absolute -left-14 top-24 w-56 "
          />
          <Image
            src={frame2}
            alt=""
            width={100}
            height={100}
            className="absolute left-[8%] top-[320px] w-[175px]"
          />
          <Image
            src={frame3}
            alt=""
            width={100}
            height={100}
            className="absolute -right-24 top-16 w-[170px] "
          />
          <Image
            src={frame4}
            alt=""
            width={100}
            height={100}
            className="absolute right-[10%] top-[350px] w-[170px] "
          />
          <Image
            src={frame2}
            alt=""
            width={100}
            height={100}
            className="absolute -right-16 bottom-16 w-[170px] "
          />
          <Image
            src={frame5}
            alt=""
            width={100}
            height={100}
            className="absolute bottom-9 left-16 w-[170px] "
          />
        </div>
      </section>
    </div>
  );
}

export function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = `/courses?q=${encodeURIComponent(query)}`;
      }}
      className="mx-auto flex w-full max-w-xl items-center gap-3"
    >
      <label className="flex h-11 flex-1 items-center gap-3 rounded-full bg-white px-5 text-gray-500">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.500-3.500" strokeLinecap="round" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Course, topic, creator"
          className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
        />
      </label>
      <button
        type="submit"
        className="h-11 rounded-full bg-[#ccff00] px-6 text-sm font-medium text-black transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Search
      </button>
    </form>
  );
}

export function CategoryCard({ className = "" }: { className?: string }) {
  return (
    <div className={`${card} ${className}`}>
      <p className="text-sm font-semibold">UI/UX Design</p>
      <p className="mt-0.5 text-[10px] text-gray-500">
        200 Courses &nbsp;•&nbsp; 1000+ Students
      </p>
    </div>
  );
}

export function ProgressCard({
  value = 55,
  className = "",
}: {
  value?: number;
  className?: string;
}) {
  return (
    <div className={`${card} w-44 sm:w-48 ${className}`}>
      <p className="text-xs">Learning Progress</p>
      <p className="mt-2 text-4xl font-semibold leading-none">{value}%</p>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-200"
      >
        <div
          className="h-full rounded-full bg-[#ccff00]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

const avatars = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/46.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
];

export function StudentsCard({ className = "" }: { className?: string }) {
  return (
    <div className={`${card} ${className}`}>
      <p className="text-sm font-semibold">Happy Students</p>
      <p className="text-[11px] text-gray-600">
        4.5 <span className="text-gray-400">(240)</span>{" "}
        <span className="text-[#ccff00] [-webkit-text-stroke:0.5px_#9bc400]">
          ★
        </span>
      </p>
      <div className="mt-2 flex items-center">
        {avatars.map((img) => (
          <Image
            key={img}
            src={img}
            alt=""
            width={32}
            height={32}
            className="-ml-2 h-8 w-8 rounded-full border-2 border-white object-cover first:ml-0"
          />
        ))}
        <span className="-ml-2 grid h-9 w-9 place-items-center rounded-full bg-[#ccff00] text-[11px] font-semibold">
          2K+
        </span>
      </div>
    </div>
  );
}

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-2 text-white">
      <svg width="30" height="32" viewBox="0 0 30 32" fill="none" aria-hidden>
        <path
          d="M2 3c0-1.1.9-2 2-2h3c1.1 0 2 .9 2 2v6.5C11 8.6 12.8 8 14.5 8 20.3 8 25 12.5 25 18s-4.700 10-10.500 10c-2.100 0-4-.6-5.500-1.700V29c0 1.100-.9 2-2 2H4c-1.100 0-2-.9-2-2V3Zm12.500 12.500c-1.400 0-2.500 1.100-2.500 2.500s1.100 2.500 2.500 2.500S17 19.400 17 18s-1.100-2.500-2.500-2.500Z"
          fill="#ccff00"
        />
      </svg>
      <span className="text-xl font-bold tracking-tight">ByteSpace</span>
    </a>
  );
}
