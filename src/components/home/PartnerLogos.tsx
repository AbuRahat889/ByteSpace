import type { ComponentType, SVGProps } from "react";
import { WavesIcon, SunburstIcon, BoltIcon, DotsIcon, RingsIcon } from "./data";
import Link from "next/link";

type Partner = {
  name: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  href?: string;
};

// Replace with real partner names/icons (or <Image> logos) later.
const partners: Partner[] = [
  { name: "Logoipsum", Icon: WavesIcon },
  { name: "Logoipsum", Icon: SunburstIcon },
  { name: "Logoipsum", Icon: BoltIcon },
  { name: "Logoipsum", Icon: DotsIcon },
  { name: "Logoipsum", Icon: RingsIcon },
];

export default function PartnerLogos() {
  return (
    <section
      aria-labelledby="partner-logos-heading"
      className="bg-[#f7f7f7] px-6 py-12 sm:py-14"
    >
      <h2 id="partner-logos-heading" className="sr-only">
        Companies that trust ByteSpace
      </h2>

      <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-14 gap-y-8 text-[#7b7f87]">
        {partners.map(({ name, Icon, href }, i) => (
          <li key={i}>
            <Link
              prefetch={false}
              href={href ?? "#"}
              className="flex items-center gap-2 transition-colors hover:text-gray-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0033e6]"
            >
              <Icon />
              <span className="text-lg font-bold tracking-tight">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
