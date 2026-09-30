// components/CreatorProfileBanner.tsx
// Reference size: 936 x 313 px. Content column: x = 86 → 860 (774px wide).
import Image from "next/image";
import { Jost, Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

type CreatorProfileBannerProps = {
  name?: string;
  badge?: string;
  role?: string;
  avatarSrc?: string;
  products?: number;
  followers?: number;
  onFollow?: () => void;
};

export default function CreatorProfileBanner({
  name = "PurePearl Studio",
  badge = "Creator",
  role = "Passionate UI/UX, Web designer",
  avatarSrc = "https://randomuser.me/api/portraits/women/44.jpg",
  products = 3,
  followers = 12,
  onFollow,
}: CreatorProfileBannerProps) {
  return (
    <section
      className={`${jost.className} relative w-full min-h-78.25 overflow-hidden bg-[#0033e6]  px-5 lg:px-0 pt-11.25 pb-12.5 text-white  `}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[95px_95px]"
      />
      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="relative h-22.5 w-22.5 shrink-0 overflow-hidden rounded-4 bg-[#F4A3B5] rounded-xl">
            <Image
              src={avatarSrc}
              alt={name}
              fill
              className="object-cover rounded-xl"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col flex-1">
            <div className="flex items-center  sm:justify-between lg:justify-start w-full gap-1.75">
              <h1
                className={`${poppins.className} text-base lg:text-[24px] font-medium leading-9 tracking-normal`}
              >
                {name}
              </h1>
              <span className="inline-flex h-5.75 w-16.5 items-center justify-center rounded-full bg-[#CCFF00] text-[12px] font-normal leading-none text-black">
                {badge}
              </span>
            </div>
            <p className="mt-0.5 text-[14px] font-light leading-5 text-white/90">
              {role}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6.25 text-base font-light leading-[160%] text-white/90 ">
          <p>
            Welcome to the creative world of [Creator&apos;s Name]. Here,
            you&apos;ll discover the passion, expertise, and inspiration that
            drive my creative journey. Let&apos;s explore and learn together!
            <br />
            ive into my creative portfolio, showcasing a glimpse of my artistic
            endeavors. From digital designs to multimedia projects, each piece
            tells a unique story. <br /> Explore the world of creativity with
            me.
          </p>
        </div>

        {/* Footer row */}
        <div className="mt-5.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="inline-flex h-7.25 items-center gap-1.5 rounded-full bg-white px-4 text-[14px] leading-none text-black">
              <span className="text-[#0033FF]">{products}</span>
              <span>Products</span>
            </div>
            <div className="inline-flex h-7.25 items-center gap-1.5 rounded-full bg-white px-4 text-[14px] leading-none text-black">
              <span className="text-[#0033FF]">{followers}</span>
              <span>Followers</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onFollow}
            className="inline-flex h-7.25 w-16 items-center justify-center rounded-full bg-[#CCFF00] text-[14px] font-normal leading-none text-black transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Follow
          </button>
        </div>
      </div>
    </section>
  );
}

/* Usage (app/page.tsx):

import CreatorProfileBanner from "@/components/CreatorProfileBanner";

export default function Page() {
  return <CreatorProfileBanner avatarSrc="/avatar.png" showGrid />;
}
*/
