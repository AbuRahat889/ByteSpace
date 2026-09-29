import {
  DesignIcon,
  DevelopmentIcon,
  ITSoftwareIcon,
  BusinessIcon,
  MarketingIcon,
  PhotographyIcon,
} from "@/constants/LearningIcon";
import type { ComponentType, SVGProps } from "react";

export type LearningPath = {
  id: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  href?: string;
};

export const learningPaths: LearningPath[] = [
  { id: "design", label: "Design", Icon: DesignIcon },
  { id: "development", label: "Development", Icon: DevelopmentIcon },
  { id: "it-software", label: "IT & Software", Icon: ITSoftwareIcon },
  { id: "business", label: "Business", Icon: BusinessIcon },
  { id: "marketing", label: "Marketing", Icon: MarketingIcon },
  { id: "photography", label: "Photography", Icon: PhotographyIcon },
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
  const { label, Icon, href = "#" } = path;

  return (
    <a
      href={href}
      className={`group flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-6 text-center transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0033e6] ${className}`}
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ccff00] transition-transform group-hover:scale-105">
        <Icon />
      </span>
      <span className="text-sm font-medium text-gray-900">{label}</span>
    </a>
  );
}
