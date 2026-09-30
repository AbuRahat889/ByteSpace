"use client";

import { ChevronDown, SlidersHorizontal, Tags, TrendingUp } from "lucide-react";
import React, { useState } from "react";
import CourseCard from "../home/CourseCard";
import { courses } from "@/constants/CourseData";
const sortOptions = ["Most relevant", "Highest rated", "Price: low to high"];

export default function CreatorsCourses() {
  const [sortBy, setSortBy] = useState(sortOptions[0]);
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-8 lg:px-0 sm:py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between ">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="px-6 py-2 border border-gray-200 rounded-full flex items-center gap-2 text-sm"
            >
              <SlidersHorizontal className="size-3.5" /> Filter
            </button>
            <button
              type="button"
              className="px-6 py-2 border border-gray-200 rounded-full flex items-center gap-2 text-sm"
            >
              <TrendingUp className="size-3.5" /> Level
            </button>
            <button
              type="button"
              className="px-6 py-2 border border-gray-200 rounded-full flex items-center gap-2 text-sm"
            >
              <Tags className="size-3.5" /> Category
            </button>
          </div>
          <label className="relative self-start lg:self-auto text-sm">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="h-9 appearance-none text-sm rounded-full border border-gray-200 bg-white pl-4 pr-9 text-gray-600 outline-none focus:border-[#0033e6]"
            >
              {sortOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-gray-500" />
          </label>
        </div>
      </section>

      <div aria-live="polite" className=" mx-auto max-w-6xl">
        {courses.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center">
            <p className="text-sm font-medium text-gray-900">
              No courses found
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Try a different search or category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
