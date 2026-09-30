"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Props = {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
  initialVisible?: number;
};

export default function CategoryFilter({
  categories,
  active,
  onChange,
  initialVisible = 18,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = categories.length > initialVisible;
  const visible = expanded ? categories : categories.slice(0, initialVisible);
  const pathName = usePathname();

  return (
    <div
      role="group"
      aria-label="Filter courses by category"
      className={cn(
        "flex flex-wrap items-center gap-x-2.5 gap-y-3",
        pathName === "/" ? "justify-center" : "justify-start",
      )}
    >
      {visible.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category)}
            className={`rounded-full px-4 py-2 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0033e6] ${
              isActive
                ? "bg-[#ccff00] font-medium text-black"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        );
      })}

      {hasMore && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="px-2 py-2 text-[11px] font-medium text-[#0033e6] hover:underline focus-visible:outline-2 focus-visible:outline-[#0033e6]"
        >
          {expanded ? "- Less" : "+ More"}
        </button>
      )}
    </div>
  );
}
