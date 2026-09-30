import learningPaths from "@/assets/learning/learning1.webp";
import crateCourse from "@/assets/learning/learning2.webp";
import Image from "next/image";

const stats = [
  { value: "12K", label: "Students" },
  { value: "70+", label: "Courses" },
  { value: "16", label: "Creators" },
];

const CheckListItem = [
  "Share Your Expertise",
  "Monetize Your Passion",
  "Flexibility and Autonomy",
  "Build a Community",
];

export default function GrowthSection() {
  return (
    <section
      aria-labelledby="growth-heading"
      className="relative isolate overflow-hidden bg-[#e9edf8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      {/* Decorative gradient circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 -top-32 -z-10 h-105] w-105] rounded-full bg-[radial-gradient(circle,rgba(214,255,70,0.65)_0%,rgba(214,255,70,0.25)_40%,transparent_72%)] blur-2xl sm:h-125 sm:w-150"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-112.5 w-112.5 rounded-full bg-[radial-gradient(circle,rgba(214,255,70,0.55)_0%,rgba(214,255,70,0.2)_40%,transparent_72%)] blur-2xl sm:h-137.5 sm:w-137.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-125 w-125 rounded-full bg-[radial-gradient(circle,rgba(150,170,255,0.35)_10%,rgba(150,170,255,0.12)_45%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl">
        {/* ================= ROW 1 ================= */}
        <div className="grid items-center gap-10 md:gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <div className="text-center lg:text-left">
            <h3 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Your Path to Professional Growth Starts Here!
            </h3>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-gray-500 lg:mx-0">
              Explore our curated selection of courses tailored to enhance your
              capabilities and accelerate your career journey. Whether you are
              looking to sharpen specific skills, gain industry expertise, or
              embark on a new career path entirely, we have the resources you
              need.
            </p>

            <div className="mt-8 flex justify-center gap-8 sm:gap-12 lg:justify-start">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-[#0033e6] sm:text-3xl">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="flex w-full justify-center lg:justify-end">
            <div className="w-full max-w-155">
              <Image
                src={learningPaths}
                alt="Learning Paths"
                width={800}
                height={800}
                className="h-auto w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* ================= ROW 2 ================= */}
        <div className="mt-16 grid items-center gap-10 md:mt-24 md:gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="order-2 flex w-full justify-center lg:order-1 lg:justify-start">
            <div className="w-full max-w-135">
              <Image
                src={crateCourse}
                alt="Create Course"
                width={600}
                height={600}
                className="h-auto w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* Text */}
          <div className="order-1 flex flex-col justify-center text-center lg:order-2 lg:text-left">
            <h3 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Create &amp; Manage Courses Easily.
            </h3>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-gray-500 lg:mx-0">
              <span className="font-semibold text-gray-700">ByteSpace</span>{" "}
              supports individuals or entities in the creation, publication, and
              administration of educational courses.
            </p>

            <div className="mx-auto mt-7 flex w-full max-w-sm flex-col gap-4 text-left lg:mx-0">
              {CheckListItem.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0033e6] text-white">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>

                  <span className="text-sm text-gray-700 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
