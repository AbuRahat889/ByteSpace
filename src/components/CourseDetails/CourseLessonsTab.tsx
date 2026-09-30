import { CourseDetail } from "@/constants/CourseData";

export default function CourseLessonsTab({ course }: { course: CourseDetail }) {
  return (
    <div>
      <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
        Explore the Modules
      </h2>
      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-500 sm:text-[13px]">
        Immerse yourself in the course content as we break down each module into
        comprehensive lessons, providing practical insights and hands-on
        experiences.
      </p>

      <h3 className="mt-8 text-xl font-semibold text-gray-900">Lesson List</h3>
      <ul className="mt-4 flex flex-col gap-6">
        {course.modules.map((m) => (
          <li key={m.number} className="flex items-start gap-3 sm:gap-4">
            <span className="mt-0.5 grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-[#ccff00]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="20"
                viewBox="0 0 30 20"
                fill="none"
              >
                <path
                  d="M20 3.33333V16.6667H3.33333V3.33333H20ZM21.6667 0L1.66667 0C0.75 0 0 0.75 0 1.66667L0 18.3333C0 19.25 0.75 20 1.66667 20H21.6667C22.5833 20 23.3333 19.25 23.3333 18.3333V12.5L30 19.1667V0.833333L23.3333 7.5V1.66667C23.3333 0.75 22.5833 0 21.6667 0Z"
                  fill="#242528"
                />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900">
                Module {m.number}: {m.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-gray-500 sm:text-[13px]">
                {m.body}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-9 text-xl font-semibold text-gray-900">
        Lesson Content
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-[13px]">
        Engage with each lesson through captivating video content, detailed
        textual explanations, and interactive elements. Download resources,
        complete assignments, and test your understanding with quizzes.
      </p>

      <h3 className="mt-9 text-xl font-semibold text-gray-900">
        Lesson Progress Tracking
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-[13px]">
        Witness your growth as you complete lessons, with an intuitive progress
        tracking feature guiding you through your learning journey.
      </p>
      <div className={`rounded-2xl border border-gray-200 bg-white p-6 mt-4 `}>
        <p className="text-xs text-gray-500 font-medium">Learning Progress</p>
        <p className="mt-2 text-4xl font-bold text-gray-900 sm:text-5xl">
          {course.progress.value}%
        </p>
        <div
          role="progressbar"
          aria-valuenow={course.progress.value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Learning progress"
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-100"
        >
          <div
            className="h-full rounded-full bg-[#ccff00]"
            style={{ width: `${course.progress.value}%` }}
          />
        </div>
      </div>
    </div>
  );
}
