import Image from "next/image";
import type { CourseDetail } from "@/constants/CourseData";

export default function CourseAboutTab({ course }: { course: CourseDetail }) {
  return (
    <div>
      <h2 className="text-base font-semibold text-gray-900">Description</h2>
      <div className="mt-3 flex flex-col gap-4">
        {course.description.map((paragraph, i) => (
          <p
            key={i}
            className="text-xs leading-relaxed text-gray-600 sm:text-[13px]"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <h2 className="mt-8 text-base font-semibold text-gray-900">Sneak Peak</h2>
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {course.snapshots.map((src, i) => (
          <li
            key={i}
            className="relative aspect-video overflow-hidden rounded-lg bg-gray-100"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 640px) 150px, 45vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-base font-semibold text-gray-900">Key Points</h2>
      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {course.keyPoints.map((point) => (
          <li
            key={point}
            className="flex items-center gap-2.5 text-xs text-gray-700 sm:text-[13px]"
          >
            <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-[#0033e6] text-white">
              <svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.500"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m5 13 4 4L19 7" />
              </svg>
            </span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
