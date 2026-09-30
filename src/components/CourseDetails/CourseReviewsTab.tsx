import Image from "next/image";
import type { CourseDetail } from "@/constants/CourseData";

function Stars({ rating }: { rating: number }) {
  return (
    <div
      aria-label={`${rating} out of 5 stars`}
      className="flex gap-0.5 text-[#ccff00]"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          aria-hidden
          className={i < Math.round(rating) ? "" : "text-gray-200"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function CourseReviewsTab({ course }: { course: CourseDetail }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-gray-900">
          Student Reviews
        </h2>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Stars rating={course.rating} />
          <span>
            {course.rating} &bull; {course.reviewCount} reviews
          </span>
        </div>
      </div>

      <ul className="mt-5 flex flex-col divide-y divide-gray-100">
        {course.reviews.map((review) => (
          <li key={review.id} className="flex gap-3 py-4 first:pt-0">
            <Image
              src={review.avatar}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="text-xs font-semibold text-gray-900">
                  {review.name}
                </p>
                <span className="text-[10px] text-gray-400">{review.date}</span>
              </div>
              <Stars rating={review.rating} />
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                {review.comment}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
