import { testimonials } from "@/constants/TestimonialData";
import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Background color washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Top center / right - lime glow */}
        <div className="absolute -top-44 left-[30%] h-125 w-125 rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.42)_10%,rgba(204,255,0,0.40)_38%,transparent_72%)] blur-3xl" />

        {/* Top right - soft green */}
        <div className="absolute -right-48 top-36 h-130 w-130 rounded-full bg-[radial-gradient(circle,rgba(204,255,0,0.28)_0%,rgba(204,255,0,0.22)_90%,transparent_72%)] blur-3xl " />

        {/* Left middle - soft blue */}
        <div className=" absolute -left-48 top-[65%] h-125 w-125 rounded-full bg-[radial-gradient(circle,rgba(120,145,255,0.30)_100%,rgba(120,145,255,0.14)_42%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <h2
            id="testimonials-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl"
          >
            Discover What Our Community Is Saying
          </h2>

          <p className="text-sm leading-relaxed text-gray-500">
            At ByteSpace, our vibrant community of learners and creators is at
            the heart of what we do. Hear directly from those who have
            experienced the transformative journey of learning and creating on
            our platform. Explore testimonials that reflect the diverse
            perspectives of enthusiastic learners and accomplished creators.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.id}>
              <TestimonialCard testimonial={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
