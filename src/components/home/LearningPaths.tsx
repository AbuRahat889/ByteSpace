import icon4 from "@/assets/icon/Business.png";
import icon1 from "@/assets/icon/Design.png";
import icon2 from "@/assets/icon/Development.png";
import icon3 from "@/assets/icon/IT & Software.png";
import icon5 from "@/assets/icon/Marketing.png";
import icon6 from "@/assets/icon/Photography.png";
import Image, { StaticImageData } from "next/image";

export type LearningPath = {
  id: string;
  label: string;
  img: StaticImageData;
  href?: string;
};

export const learningPaths: LearningPath[] = [
  { id: "design", label: "Design", img: icon1 },
  { id: "development", label: "Development", img: icon2 },
  { id: "it-software", label: "IT & Software", img: icon3 },
  { id: "business", label: "Business", img: icon4 },
  { id: "marketing", label: "Marketing", img: icon5 },
  { id: "photography", label: "Photography", img: icon6 },
];

export default function LearningPaths() {
  return (
    <section
      aria-labelledby="paths-heading"
      className="bg-white px-4 py-14 sm:px-6 sm:py-10"
    >
      <div className="mx-auto max-w-4xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="paths-heading"
            className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl"
          >
            Explore Diverse Learning Paths at Bytespace
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-gray-500 sm:text-[13px]">
            At Bytespace, we believe in empowering individuals through
            knowledge. Our diverse range of courses spans various fields,
            ensuring there&apos;s something for everyone. Unleash your potential
            and explore our carefully curated categories.
          </p>
        </header>

        <ul className="mx-auto mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {learningPaths.map((path) => (
            <li key={path.id}>
              <LearningPathCard path={path} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Props = {
  path: LearningPath;
  className?: string;
};

export function LearningPathCard({ path, className = "" }: Props) {
  const { label, img } = path;

  return (
    <div
      className={`group flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-6 text-center transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0033e6] ${className}`}
    >
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ccff00] transition-transform group-hover:scale-105">
        <Image src={img} alt={label} width={24} height={24} loading="lazy" />
      </div>
      <span className="text-sm font-medium text-gray-900">{label}</span>
    </div>
  );
}
