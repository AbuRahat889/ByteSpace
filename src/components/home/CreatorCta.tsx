import bgImage from "@/assets/creatorbg.jpg";
import Link from "next/link";

export default function CreatorCTA() {
  return (
    <section
      aria-labelledby="creator-cta-heading"
      style={{ backgroundImage: `url(${bgImage.src})` }}
      className="relative bg-contain  lg:bg-cover bg-center bg-no-repeat px-4 py-16 sm:px-6 sm:py-20 lg:py-24 "
    >
      {/* Optional dark overlay */}
      <div className="absolute inset-0 bg-black/10" />

      <div className="relative mx-auto max-w-2xl text-center text-white">
        <h2
          id="creator-cta-heading"
          className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl md:text-4xl"
        >
          Unlock Your Potential as a Creator with ByteSpace
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm">
          Experience the collaboration of numerous creators and an expanding
          selection of courses. Register now and become a part of a community
          comprising over 10,000 local and international creators. Utilize our
          Course Editor, and showcase your expertise by publishing your finest
          course on the ByteSpace Course Library.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-[#ccff00] px-7 py-3 text-sm font-medium text-black transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Join as Creator
        </Link>
      </div>
    </section>
  );
}
