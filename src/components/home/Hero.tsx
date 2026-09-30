"use client";
import heroImage from "@/assets/hero/heroImage.webp";
import { useState } from "react";
import frame1 from "@/assets/hero/Frame1.png";
import frame2 from "@/assets/hero/Frame2.png";
import frame3 from "@/assets/hero/Cone.png";
import frame4 from "@/assets/hero/Mask1.png";
import frame5 from "@/assets/hero/Cone2.png";
import Image from "next/image";
import { avatars } from "./data";

const card = "rounded-xl bg-white p-3 text-gray-900 shadow-lg sm:p-4";

export function Hero() {
  return (
    <div className="relative bg-[#0033e6]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[95px_95px]"
      />
      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-0 pt-8 text-center text-white sm:px-6 sm:pt-10">
        <h1 className="mx-auto max-w-3xl text-3xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
          Get Access to Hundreds Courses Available
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-xs leading-5 text-white/90 sm:mt-8 sm:text-base sm:leading-normal">
          Unlock your creativity, gain valuable knowledge, and grow your
          business with our wide range of courses.
        </p>

        <div className="mt-7 sm:mt-10">
          <SearchBar />
        </div>

        {/* Visual stage */}
        <div className="relative mx-auto mt-4 h-95 w-full max-w-4xl sm:mt-6 sm:h-110">
          {/* lime half-circle */}

          <div
            aria-hidden
            className="absolute bottom-0 left-1/2 h-70 w-[145vw] max-w-200 -translate-x-1/2 rounded-t-full bg-[#ccff00] sm:h-100"
          />

          {/* person */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
            <Image
              src={heroImage}
              alt="Smiling student with headphones holding a laptop"
              width={1000}
              height={1000}
              priority
              className="h-85 w-auto max-w-none sm:h-102.5 md:h-110.25 "
            />
          </div>

          {/* floating cards */}
          <CategoryCard className="absolute left-0 top-20 z-20 origin-left scale-[.78] text-left sm:left-16 sm:top-28 sm:scale-100 md:left-32" />
          <ProgressCard className="absolute right-0 top-28 z-20 origin-right scale-[.78] text-left sm:right-16 sm:top-36 sm:scale-100 md:right-40" />
          <StudentsCard className="absolute bottom-3 left-0 z-20 origin-bottom-left scale-[.78] text-left sm:bottom-14 sm:left-16 sm:scale-100 md:left-28" />
        </div>

        {/* decorative shapes (hidden on small screens) */}
        <div aria-hidden className="hidden xl:block">
          <Image
            src={frame1}
            alt=""
            width={100}
            height={100}
            className="absolute -left-14 top-24 w-56"
            loading="lazy"
          />
          <Image
            src={frame2}
            alt=""
            width={100}
            height={100}
            loading="lazy"
            className="absolute left-[8%] top-80 w-43.75"
          />
          <Image
            src={frame3}
            alt=""
            width={100}
            height={100}
            loading="lazy"
            className="absolute -right-24 top-16 w-42.5 "
          />
          <Image
            src={frame4}
            alt=""
            width={100}
            height={100}
            loading="lazy"
            className="absolute right-[10%] top-87.5 w-42.5 "
          />
          <Image
            src={frame2}
            alt=""
            width={100}
            height={100}
            loading="lazy"
            className="absolute -right-16 bottom-16 w-42.5 "
          />
          <Image
            src={frame5}
            alt=""
            width={100}
            height={100}
            loading="lazy"
            className="absolute bottom-9 left-16 w-42.5  "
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
      className="mx-auto flex w-full max-w-xl flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3"
    >
      <label className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-full bg-white px-4 text-left text-gray-500 sm:px-5">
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
          className="w-full min-w-0 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500 py-3"
        />
      </label>
      <button
        type="submit"
        className="h-11 rounded-full bg-[#ccff00] px-6 text-sm font-medium text-black transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:shrink-0"
      >
        Search
      </button>
    </form>
  );
}

export function CategoryCard({ className = "" }: { className?: string }) {
  return (
    <div className={`${card} ${className}`}>
      <p className="text-xs font-semibold sm:text-sm">UI/UX Design</p>
      <p className="mt-0.5 whitespace-nowrap text-[9px] text-gray-500 sm:text-[10px]">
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
    <div className={`${card} w-36 sm:w-48 ${className}`}>
      <p className="text-[10px] sm:text-xs">Learning Progress</p>
      <p className="mt-2 text-3xl font-semibold leading-none sm:text-4xl">
        {value}%
      </p>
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

export function StudentsCard({ className = "" }: { className?: string }) {
  return (
    <div className={`${card} w-40 ${className} sm:w-auto`}>
      <p className="text-xs font-semibold sm:text-sm">Happy Students</p>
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
            alt="Student avatar"
            width={32}
            height={32}
            loading="lazy"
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
