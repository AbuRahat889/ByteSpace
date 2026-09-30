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

      <h2 className="py-6 text-base font-semibold text-gray-900">Key Points</h2>
      <ul className=" space-y-4">
        {course.keyPoints.map((point) => (
          <li
            key={point}
            className="flex items-center gap-2.5 text-xs text-gray-700 sm:text-[13px]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z"
                fill="#003BE2"
              />
            </svg>  
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
