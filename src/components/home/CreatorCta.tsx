import bgImage from "@/assets/creatorbg.webp";
import Link from "next/link";

export default function CreatorCTA() {
  return (
    <section
      aria-labelledby="creator-cta-heading"
      style={{ backgroundImage: `url(${bgImage.src})` }}
      className=" relative overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-14 sm:px-6 sm:py-18 md:py-20 lg:py-24 "
    >
      {/* Overlay */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/10" />

      <div className=" relative mx-auto w-full max-w-2xl text-center text-white ">
        <h2
          id="creator-cta-heading"
          className=" text-xl font-bold leading-tight tracking-tight sm:text-2xl md:text-3xl lg:text-4xl "
        >
          Unlock Your Potential as a Creator with ByteSpace
        </h2>

        <p className=" mx-auto mt-4 max-w-85 text-[11px] leading-relaxed text-white/85 sm:mt-5 sm:max-w-xl sm:text-xs  md:text-sm ">
          Experience the collaboration of numerous creators and an expanding
          selection of courses. Register now and become a part of a community
          comprising over 10,000 local and international creators. Utilize our
          Course Editor, and showcase your expertise by publishing your finest
          course on the ByteSpace Course Library.
        </p>

        <Link
          href="/"
          prefetch={false}
          className=" mt-6 inline-flex items-center justify-center rounded-full bg-[#ccff00] px-6 py-2.5 text-xs font-medium text-black transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-7 sm:px-7 sm:py-3 sm:text-sm "
        >
          Join as Creator
        </Link>
      </div>
    </section>
  );
}
