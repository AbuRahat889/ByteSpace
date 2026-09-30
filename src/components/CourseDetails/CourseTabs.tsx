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
