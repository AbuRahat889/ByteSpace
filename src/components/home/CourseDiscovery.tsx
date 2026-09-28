"use client";

import { categories, courses, FEATURED } from "@/constants/CourseData";
import { useMemo, useState } from "react";
import CategoryFilter from "./CategoryFilter";
import CourseCard from "./CourseCard";


export default function CourseDiscovery() {
  const [active, setActive] = useState(FEATURED);

  const filtered = useMemo(
    () =>
      courses.filter((c) =>
        active === FEATURED ? c.featured : c.categories.includes(active),
      ),
    [active],
  );

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="bg-white px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="courses-heading"
            className="text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl"
          >
            Discover Your Passion, <br className="hidden sm:block" /> Build Your
            Skills
          </h2>
          <p className="mt-5 text-xs leading-relaxed text-gray-500 sm:text-[13px]">
            At Bytespace Courses, we bring you closer to life-changing
            knowledge. Explore a variety of courses across different fields,
            from technology to the arts, and make a difference in your career
            and life.
          </p>
        </header>

        <div className="mx-auto mt-8 max-w-4xl">
          <CategoryFilter
            categories={categories}
            active={active}
            onChange={setActive}
          />
        </div>

        <div aria-live="polite" className="mt-10">
          {filtered.length > 0 ? (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((course) => (
                <li key={course.id}>
                  <CourseCard course={course} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-14 text-center">
              <p className="text-sm font-medium text-gray-900">
                No courses in {active} yet
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Try another category or browse the featured courses.
              </p>
              <button
                type="button"
                onClick={() => setActive(FEATURED)}
                className="mt-5 rounded-full bg-[#ccff00] px-5 py-2 text-xs font-medium text-black hover:brightness-95"
              >
                Show featured courses
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
