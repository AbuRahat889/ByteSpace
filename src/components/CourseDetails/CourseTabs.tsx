import { useState } from "react";
import CourseAboutTab from "./CourseAboutTab";
import CourseLessonsTab from "./CourseLessonsTab";
import CourseReviewsTab from "./CourseReviewsTab";
import { CourseProps } from "./CourseSidebar";

export function CourseTabs({ course }: CourseProps) {
  const [active, setActive] = useState<"about" | "lessons" | "reviews">(
    "about",
  );
  const tabs = ["about", "lessons", "reviews"] as const;

  return (
    <div className="pt-10">
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={active === tab}
            onClick={() => setActive(tab)}
            className={`relative px-4 py-3 text-sm font-medium capitalize sm:text-sm rounded-full ${active === tab ? "text-gray-900 bg-[#ccff00]" : "text-gray-400 bg-gray-100"}`}
          >
            {tab}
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
