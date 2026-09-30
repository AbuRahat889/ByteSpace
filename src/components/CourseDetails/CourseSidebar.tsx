import { CourseDetail } from "@/constants/CourseData";
import Image from "next/image";

export type CourseProps = { course: CourseDetail };

export default function CourseSidebar({ course }: CourseProps) {
  return (
    <aside className="flex w-full max-w-none flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:max-w-80 sm:p-8">
      <div className="">
        <p className="text-sm md:text-base font-semibold text-black">
          {course.totalLessons} Lessons ({course.totalDuration})
        </p>
        <ol className="mt-2 divide-y divide-gray-100">
          {course.lessons.slice(0, 3).map((lesson) => (
            <li key={lesson.id} className="flex items-center gap-3 py-3">
              <span className="w-4 text-sm text-gray-800">
                {String(lesson.number).padStart(2, "0")}
              </span>
              <span
                className={`min-w-0 flex-1 truncate text-sm font-normal ${lesson.locked ? "text-gray-400" : "text-gray-800"}`}
              >
                {lesson.title}
              </span>
              <span className="text-sm text-blue-600">{lesson.duration}</span>
            </li>
          ))}
        </ol>
        <p className="text-sm text-gray-500">99 more videos</p>
        <p className="text-sm text-gray-500 mt-4">
          Ready to Dive In? Enroll Now and Start Building Your Digital Future!
        </p>
        <p className="my-6 text-2xl font-bold text-[#0033e6]">
          ${course.price}
          <span className="text-xs font-normal text-gray-500">/lifetime</span>
        </p>
        <button
          type="button"
          className=" h-11 w-full rounded-full bg-[#ccff00] text-sm font-medium text-black hover:brightness-95"
        >
          Enroll Now
        </button>
      </div>
      <div className="mt-6">
        <p className="text-sm md:text-base font-semibold text-black">
          This course includes
        </p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {course.includes.map((item) => (
            <li
              key={item.text}
              className="text-sm text-gray-500 flex items-center gap-2 space-y-3"
            >
              {item.icon} {item.text}
            </li>
          ))}
        </ul>
      </div>
      <hr className="border-gray-200" />
      <div className="">
        <div className="flex items-center gap-3">
          <Image
            src={course.creatorAvatar}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
            loading="lazy"
          />
          <div className="flex flex-col">
            <p className="text-sm font-semibold text-gray-900">
              {course.creatorName}
            </p>
            <p className="text-xs font-normal text-gray-600">
              Professional Creator
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-gray-500">{course.creatorBio}</p>
        <button
          type="button"
          className="w-36 py-3 rounded-full border border-gray-200 text-sm font-medium text-[#4b4c53] hover:bg-gray-50 mt-4"
        >
          See Full Profile
        </button>
      </div>
    </aside>
  );
}
