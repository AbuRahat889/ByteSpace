import { Testimonial } from "@/constants/TestimonialData";
import Image from "next/image";

type Props = {
  testimonial: Testimonial;
  className?: string;
};

export default function TestimonialCard({
  testimonial,
  className = "",
}: Props) {
  const { name, role, quote, avatar } = testimonial;

  return (
    <figure
      className={`rounded-2xl bg-white p-6 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.12)] ${className}`}
    >
      <Image
        src={avatar}
        alt=""
        width={48}
        height={48}
        className="h-12 w-12 rounded-full object-cover ring-2 ring-white"
      />
      <figcaption className="mt-4">
        <p className="text-sm font-semibold text-gray-900">{name}</p>
        <p className="text-xs font-medium text-[#0033e6]">{role}</p>
      </figcaption>
      <blockquote className="mt-3 text-[13px] leading-relaxed text-gray-500">
        &ldquo;{quote}&rdquo;
      </blockquote>
    </figure>
  );
}
