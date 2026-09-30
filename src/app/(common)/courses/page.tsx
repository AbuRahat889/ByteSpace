"use client";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Tags,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";
import CategoryFilter from "@/components/home/CategoryFilter";
import CourseCard from "@/components/home/CourseCard";
import { categories, courses, FEATURED } from "@/constants/CourseData";

const COURSES_PER_PAGE = 6;

const sortOptions = ["Most relevant", "Highest rated", "Price: low to high"];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState(FEATURED);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState(sortOptions[0]);
  const [page, setPage] = useState(1);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = courses.filter((course) => {
      const matchesCategory =
        activeCategory === FEATURED
          ? course.featured
          : course.categories.includes(activeCategory);
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.creator.toLowerCase().includes(query) ||
        course.categories.some((category) =>
          category.toLowerCase().includes(query),
        );

      return matchesCategory && matchesSearch;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "Highest rated") return b.rating - a.rating;
      if (sortBy === "Price: low to high") return a.price - b.price;
      return 0;
    });
  }, [activeCategory, search, sortBy]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredCourses.length / COURSES_PER_PAGE),
  );
  const currentPage = Math.min(page, pageCount);
  const visibleCourses = filteredCourses.slice(
    (currentPage - 1) * COURSES_PER_PAGE,
    currentPage * COURSES_PER_PAGE,
  );

  function updateCategory(category: string) {
    setActiveCategory(category);
    setPage(1);
  }

  function updateSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <main className="min-h-screen x">
      <div className="bg-[#0033e6]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[95px_95px]"
        />
        <section className="blue-grid px-4 pb-8 pt-10 text-white sm:pb-10 sm:pt-14">
          <div className="mx-auto max-w-6xl text-center">
            <h1 className="text-2xl font-semibold sm:text-4xl">
              Find Your Next Course
            </h1>
            <div className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search courses</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(event) => updateSearch(event.target.value)}
                  placeholder="Search"
                  className="h-11 w-full rounded-full border-0 bg-white pl-11 pr-4 text-sm text-gray-900 outline-none ring-2 ring-transparent placeholder:text-gray-400 focus:ring-[#ccff00]"
                />
              </label>
              <label className="relative shrink-0">
                <span className="sr-only">Search type</span>
                <select className="h-11 w-full appearance-none rounded-full bg-[#ccff00] px-5 pr-10 text-left text-xs font-medium text-black outline-none sm:w-32">
                  <option>Courses</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-black" />
              </label>
            </div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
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
              className="h-9 appearance-none rounded-full border border-gray-200 bg-white pl-4 pr-9 text-xs text-gray-600 outline-none focus:border-[#0033e6]"
            >
              {sortOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-gray-500" />
          </label>
        </div>

        <div className="mt-6">
          <CategoryFilter
            categories={categories.slice(0, 9)}
            active={activeCategory}
            onChange={updateCategory}
          />
        </div>

        <div aria-live="polite" className="mt-8">
          {visibleCourses.length > 0 ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCourses.map((course) => (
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

        <nav
          aria-label="Course pages"
          className="mt-12 flex items-center justify-center gap-3 pb-2"
        >
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            className="grid size-9 place-items-center rounded-full border border-gray-200 text-gray-700 transition hover:border-[#0033e6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex items-center gap-1 text-sm font-medium">
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  type="button"
                  key={pageNumber}
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  onClick={() => setPage(pageNumber)}
                  className={`grid size-8 place-items-center rounded-md transition ${
                    currentPage === pageNumber
                      ? " text-gray-800 bg-[#ccff00]"
                      : "text-black hover:bg-gray-100"
                  }`}
                >
                  {pageNumber}
                </button>
              ),
            )}
          </div>
          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage === pageCount}
            onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
            className="grid size-9 place-items-center rounded-full border border-gray-200 text-gray-700 transition hover:border-[#0033e6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </nav>
      </section>
    </main>
  );
}
