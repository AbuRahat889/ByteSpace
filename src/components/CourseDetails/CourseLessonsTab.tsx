import type { CourseDetail } from "@/constants/CourseData";

export default function CourseLessonsTab({ course }: { course: CourseDetail }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">
          Course Content
        </h2>
        <p className="text-[11px] text-gray-500">
          {course.totalLessons} lessons &bull; {course.totalDuration}
        </p>
      </div>
      <ol className="mt-3 flex flex-col divide-y divide-gray-100">
        {course.lessons.map((lesson) => (
          <li key={lesson.id} className="flex items-center gap-3 py-3.5">
            <span className="w-4 shrink-0 text-[11px] font-medium text-gray-400">
              {String(lesson.number).padStart(2, "0")}
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[#0033e6]"
              aria-hidden
            >
              <circle cx="12" cy="12" r="9" />
              <path
                d="M10 8.500v7l6-3.500-6-3.500Z"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            {/* <LessonIcon locked={lesson.locked} /> */}
            <span
              className={`min-w-0 flex-1 truncate text-xs ${lesson.locked ? "text-gray-400" : "text-gray-800"}`}
            >
              {lesson.title}
            </span>
            <span className="shrink-0 text-[10px] text-gray-400">
              {lesson.duration}
            </span>
          </li>
        ))}
      </ol>
      {/* <LessonList lessons={course.lessons} className="mt-3" /> */}
    </div>
  );
}
