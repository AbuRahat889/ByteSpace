"use client";

import type { CourseDetail, Review } from "@/constants/CourseData";
import Image from "next/image";
import { useMemo, useState } from "react";

export default function CourseReviewsTab({ course }: { course: CourseDetail }) {
  const [filter, setFilter] = useState<number | "all">("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? course.reviews
        : course.reviews.filter((r) => r.rating === filter),
    [course.reviews, filter],
  );

  return (
    <div>
      <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
        What Learners Are Saying
      </h2>
      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-500 sm:text-[13px]">
        Discover what our learners have to say about their experience with
        &lsquo;{course.title}.&rsquo; Read reviews and ratings from individuals
        who have embarked on the transformative journey of mastering digital
        asset creation.
      </p>

      <RatingBreakdown
        rating={course.rating}
        breakdown={course.ratingBreakdown}
        className="mt-6"
      />

      <h3 className="text-base font-semibold text-gray-900 sm:text-lg mt-10">
        Individual Reviews:
      </h3>
      <ReviewFilter active={filter} onChange={setFilter} className="mt-3" />

      <div aria-live="polite" className="mt-5">
        {filtered.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {filtered.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-gray-300 px-5 py-10 text-center text-xs text-gray-500">
            No {filter}-star reviews yet.
          </p>
        )}
      </div>
    </div>
  );
}

const stars = [5, 4, 3, 2, 1] as const;

export function RatingBreakdown({
  rating,
  breakdown,
  className = "",
}: RatingBreakdownProps) {
  const total = stars.reduce((sum, s) => sum + breakdown[s], 0);

  return (
    <div
      className={`flex flex-col gap-6 rounded-2xl border border-gray-200 p-6 sm:flex-row sm:items-center ${className}`}
    >
      {/* Overall rating */}
      <div className="shrink-0 rounded-xl bg-[#ccff00] px-8 py-6 text-center sm:px-10 sm:py-8">
        <p className="text-sm font-medium uppercase tracking-wide text-black/60">
          Ratings
        </p>

        <p className="text-4xl font-bold leading-none text-black sm:text-5xl">
          {rating.toFixed(1)}
        </p>
      </div>

      {/* Breakdown */}
      <ul className="min-w-0 flex-1 space-y-2">
        {stars.map((s) => {
          const count = breakdown[s];
          const pct = total > 0 ? (count / total) * 100 : 0;

          return (
            <li
              key={s}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-3"
            >
              {/* Progress bar */}
              <div className="h-2 min-w-0 overflow-hidden rounded-full bg-black/10">
                <div
                  className="h-full rounded-full bg-[#ccff00] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>

              {/* Stars */}
              <span
                className="flex shrink-0 whitespace-nowrap text-sm tracking-[-1px] text-black"
                aria-label={`${s} stars`}
              >
                {"★".repeat(s)}
              </span>

              {/* Count */}
              <span className=" shrink-0 text-right text-[11px] text-black/70">
                {count}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type RatingBreakdownProps = {
  rating: number;
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
  className?: string;
};

type ReviewFilterProps = {
  active: number | "all";
  onChange: (value: number | "all") => void;
  className?: string;
};

const options: { value: number | "all"; label: string }[] = [
  { value: "all", label: "All rating" },
  { value: 5, label: "5" },
  { value: 4, label: "4" },
  { value: 3, label: "3" },
  { value: 2, label: "2" },
  { value: 1, label: "1" },
];

export function ReviewFilter({
  active,
  onChange,
  className = "",
}: ReviewFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter reviews by rating"
      className={`flex flex-wrap gap-2 ${className}`}
    >
      {options.map((opt) => {
        const isActive = opt.value === active;
        return (
          <button
            key={opt.label}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.value)}
            className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0033e6] ${
              isActive
                ? "bg-[#ccff00] text-black"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {opt.label}
            {opt.value !== "all" && <span aria-hidden>★</span>}
          </button>
        );
      })}
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div
      aria-label={`${rating} out of 5 stars`}
      className="flex gap-0.5 text-[19px] text-[#ccff00]"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden className={i < rating ? "" : "text-gray-200"}>
          ★
        </span>
      ))}
    </div>
  );
}

export function ReviewCard({
  review,
  className = "",
}: {
  review: Review;
  className?: string;
}) {
  return (
    <li
      className={`rounded-2xl border border-gray-200 bg-white p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <Image
          src={review.avatar}
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {review.name}
              </p>
              <p className="text-[11px] text-gray-500">{review.role}</p>
            </div>
            <span className="shrink-0 text-[11px] text-gray-400">
              {review.date}
            </span>
          </div>
          <Stars rating={review.rating} />
          <p className="text-sm leading-relaxed text-gray-600 sm:text-[13px]">
            {review.comment}
          </p>
        </div>
      </div>
    </li>
  );
}
