import { CourseType } from "@/constants/CourseData";
import Image from "next/image";
import { avatars } from "./data";

type Props = {
  course: CourseType;
  users?: string[];
  className?: string;
};

function MetaPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-white/80 px-2 py-1 text-[10px] leading-none text-gray-700 backdrop-blur-sm">
      {children}
    </span>
  );
}

function LevelIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="currentColor"
      aria-hidden
    >
      <rect x="0" y="6" width="2" height="4" rx=".5" />
      <rect x="4" y="3" width="2" height="7" rx=".5" />
      <rect x="8" y="0" width="2" height="10" rx=".5" opacity=".35" />
    </svg>
  );
}

export default function CourseCard({
  course,
  users = avatars,
  className = "",
}: Props) {
  const {
    title,
    creator,
    image,
    level,
    lessonCount,
    duration,
    comments,
    rating,
    price,
    students,
  } = course;

  return (
    <article
      onClick={() => {
        window.location.href = `/courses/${course.id}`;
      }}
      className={`rounded-2xl border border-gray-200 bg-white p-2.5 cursor-pointer group ${className}`}
    >
      <div className="relative h-40 overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
        />

        <div className="absolute inset-x-2 bottom-2 flex flex-wrap gap-1">
          <MetaPill>{lessonCount} Lessons</MetaPill>
          <MetaPill>{duration}</MetaPill>
          <MetaPill>{comments} Comments</MetaPill>
        </div>
      </div>

      <div className="px-1.5 pb-2 pt-3">
        <div className="flex items-start justify-between gap-3">
          <h3
            className="min-w-0 truncate text-sm font-semibold text-gray-900 group-hover:text-[#ccff00] transition-colors ease-in-out delay-200"
            title={title}
          >
            {title}
          </h3>
          <span className="flex shrink-0 items-center gap-1 text-[11px] text-gray-600">
            {rating.toFixed(1)}{" "}
            <span aria-hidden className="text-gray-300">
              ★
            </span>
            <span className="sr-only">out of 5</span>
          </span>
        </div>
        <p className="mt-0.5 text-[10px] text-gray-500">
          by{" "}
          <a href="#" className="text-[#0033e6] hover:underline">
            {creator}
          </a>
        </p>

        <div className="mt-3 flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-md bg-gray-100 px-2 py-1.5 text-[10px] text-gray-600">
            <LevelIcon /> {level}
          </span>
          <div className="flex items-center">
            {users.map((src) => (
              <Image
                key={src}
                src={src}
                alt=""
                width={24}
                height={24}
                className="-ml-1.5 h-6 w-6 rounded-full border-2 border-white object-cover first:ml-0"
                loading="lazy"
              />
            ))}
            <span className="-ml-1.5 grid h-6 min-w-6 place-items-center rounded-full border-2 border-white bg-[#ccff00] px-1 text-[9px] font-semibold text-black">
              {students}
            </span>
          </div>
        </div>

        <p className="mt-3 text-sm font-bold text-[#0033e6]">
          ${price}
          <span className="text-[9px] font-normal text-gray-500">
            /lifetime
          </span>
        </p>
      </div>
    </article>
  );
}
