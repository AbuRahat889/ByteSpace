"use client";

import Image from "next/image";
import { useState } from "react";
import type { CourseDetail } from "@/constants/CourseData";
import CourseAboutTab from "./CourseAboutTab";
import CourseLessonsTab from "./CourseLessonsTab";
import CourseReviewsTab from "./CourseReviewsTab";

export default function CourseDetailsPage({
  course,
}: {
  course: CourseDetail;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <main>
      <header className="relative overflow-hidden bg-[#0033e6] px-4 py-10 sm:px-6 sm:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[95px_95px]"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-xl font-bold leading-snug text-white sm:text-2xl md:text-[36px]">
              {course.title}
            </h1>
            <p className="text-xs text-white/80 sm:text-lg font-semibold  ">
              {course.subtitle}
            </p>
            <p className="mt-3 text-base font-medium text-white/70">
              by{" "}
              <span className="text-[#ccff00] underline underline-offset-2 ">
                {course.creatorName}
              </span>
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px] text-white">
              <div className="rounded-full bg-white text-sm font-medium py-2 px-6 text-black flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M16.5 4H19.5V20H16.5V4ZM4.5 14H7.5V20H4.5V14ZM10.5 9H13.5V20H10.5V9Z"
                    fill="#003BE2"
                  />
                </svg>{" "}
                {course.level}
              </div>
              <div className="rounded-full bg-white text-sm font-medium py-2 px-6 text-black flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M14.43 9.61158L12.96 4.77158C12.67 3.82158 11.33 3.82158 11.05 4.77158L9.57002 9.61158H5.12002C4.15002 9.61158 3.75002 10.8616 4.54002 11.4216L8.18002 14.0216L6.75002 18.6316C6.46002 19.5616 7.54002 20.3116 8.31002 19.7216L12 16.9216L15.69 19.7316C16.46 20.3216 17.54 19.5716 17.25 18.6416L15.82 14.0316L19.46 11.4316C20.25 10.8616 19.85 9.62158 18.88 9.62158H14.43V9.61158Z"
                    fill="#003BE2"
                  />
                </svg>{" "}
                {course.rating} ({course.reviewCount} reviews)
              </div>
              <div className="rounded-full bg-white text-sm font-medium py-2 px-6 text-black flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M16.67 13.13C18.04 14.06 19 15.32 19 17V20H23V17C23 14.82 19.43 13.53 16.67 13.13Z"
                    fill="#003BE2"
                  />
                  <path
                    d="M15 12C17.21 12 19 10.21 19 8C19 5.79 17.21 4 15 4C14.53 4 14.09 4.1 13.67 4.24C14.5 5.27 15 6.58 15 8C15 9.42 14.5 10.73 13.67 11.76C14.09 11.9 14.53 12 15 12Z"
                    fill="#003BE2"
                  />
                  <path
                    d="M9 12C11.21 12 13 10.21 13 8C13 5.79 11.21 4 9 4C6.79 4 5 5.79 5 8C5 10.21 6.79 12 9 12ZM9 6C10.1 6 11 6.9 11 8C11 9.1 10.1 10 9 10C7.9 10 7 9.1 7 8C7 6.9 7.9 6 9 6Z"
                    fill="#003BE2"
                  />
                  <path
                    d="M9 13C6.33 13 1 14.34 1 17V20H17V17C17 14.34 11.67 13 9 13ZM15 18H3V17.01C3.2 16.29 6.3 15 9 15C11.7 15 14.8 16.29 15 17V18Z"
                    fill="#003BE2"
                  />
                </svg>{" "}
                {course.students} Students
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              navigator.share?.({
                title: course.title,
                url: window.location.href,
              })
            }
            className="self-start rounded-full bg-[#ccff00] px-4 py-2 text-sm font-semibold flex items-center gap-2 text-black hover:brightness-95 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M18 16.12C17.24 16.12 16.56 16.42 16.04 16.89L8.91 12.74C8.96 12.51 9 12.28 9 12.04C9 11.8 8.96 11.57 8.91 11.34L15.96 7.23004C16.5 7.73004 17.21 8.04004 18 8.04004C19.66 8.04004 21 6.70004 21 5.04004C21 3.38004 19.66 2.04004 18 2.04004C16.34 2.04004 15 3.38004 15 5.04004C15 5.28004 15.04 5.51004 15.09 5.74004L8.04 9.85004C7.5 9.35004 6.79 9.04004 6 9.04004C4.34 9.04004 3 10.38 3 12.04C3 13.7 4.34 15.04 6 15.04C6.79 15.04 7.5 14.73 8.04 14.23L15.16 18.39C15.11 18.6 15.08 18.82 15.08 19.04C15.08 20.65 16.39 21.96 18 21.96C19.61 21.96 20.92 20.65 20.92 19.04C20.92 17.43 19.61 16.12 18 16.12ZM18 4.04004C18.55 4.04004 19 4.49004 19 5.04004C19 5.59004 18.55 6.04004 18 6.04004C17.45 6.04004 17 5.59004 17 5.04004C17 4.49004 17.45 4.04004 18 4.04004ZM6 13.04C5.45 13.04 5 12.59 5 12.04C5 11.49 5.45 11.04 6 11.04C6.55 11.04 7 11.49 7 12.04C7 12.59 6.55 13.04 6 13.04ZM18 20.06C17.45 20.06 17 19.61 17 19.06C17 18.51 17.45 18.06 18 18.06C18.55 18.06 19 18.51 19 19.06C19 19.61 18.55 20.06 18 20.06Z"
                fill="#242528"
              />
            </svg>
            Share
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-10 lg:py-10">
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-gray-200">
          <Image
            src={course.videoThumbnail || course.image}
            alt={`Preview of ${course.title}`}
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover"
          />
          {!isPlaying && (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play preview of ${course.title}`}
              className="absolute inset-0 grid place-items-center bg-black/10 hover:bg-black/20"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-2xl text-[#0033e6] shadow-lg">
                ▶
              </span>
            </button>
          )}
        </div>
        <CourseSidebar course={course} />
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:grid lg:grid-cols-[1fr_320px] lg:gap-10">
        <CourseTabs course={course} />
      </div>
    </main>
  );
}

type CourseProps = { course: CourseDetail };

export function CourseSidebar({ course }: CourseProps) {
  return (
    <aside className="flex flex-col gap-4">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-xs text-gray-500">
          {course.totalLessons} Lessons ({course.totalDuration})
        </p>
        <ol className="mt-2 divide-y divide-gray-100">
          {course.lessons.slice(0, 3).map((lesson) => (
            <li key={lesson.id} className="flex items-center gap-3 py-3">
              <span className="w-4 text-[11px] text-gray-400">
                {String(lesson.number).padStart(2, "0")}
              </span>
              <span
                className={`min-w-0 flex-1 truncate text-xs ${lesson.locked ? "text-gray-400" : "text-gray-800"}`}
              >
                {lesson.title}
              </span>
              <span className="text-[10px] text-gray-400">
                {lesson.duration}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-2xl font-bold text-[#0033e6]">
          ${course.price}
          <span className="text-xs font-normal text-gray-500">/lifetime</span>
        </p>
        <button
          type="button"
          className="mt-4 h-11 w-full rounded-full bg-[#ccff00] text-sm font-medium text-black hover:brightness-95"
        >
          Enroll Now
        </button>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold text-gray-900">
          This course includes
        </p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {course.includes.map((item) => (
            <li key={item} className="text-xs text-gray-600">
              ✓ {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <Image
            src={course.creatorAvatar}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <p className="text-sm font-semibold text-gray-900">
            {course.creatorName}
          </p>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-gray-500">
          {course.creatorBio}
        </p>
      </div>
    </aside>
  );
}

export function CourseTabs({ course }: CourseProps) {
  const [active, setActive] = useState<"about" | "lessons" | "reviews">(
    "about",
  );
  const tabs = ["about", "lessons", "reviews"] as const;

  return (
    <div>
      <div role="tablist" className="flex gap-2 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={active === tab}
            onClick={() => setActive(tab)}
            className={`relative px-4 py-2.5 text-xs font-medium capitalize sm:text-sm ${active === tab ? "text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
          >
            {tab}
            <span
              className={`absolute inset-x-2 -bottom-px h-0.5 ${active === tab ? "bg-[#ccff00]" : "bg-transparent"}`}
            />
          </button>
        ))}
      </div>
      <div className="pt-6">
        {active === "about" && <CourseAboutTab course={course} />}
        {active === "lessons" && <CourseLessonsTab course={course} />}
        {active === "reviews" && <CourseReviewsTab course={course} />}
      </div>
    </div>
  );
}
