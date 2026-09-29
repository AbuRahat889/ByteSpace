import Image from "next/image";
import authImage from "@/assets/authImage.webp";
import logo from "@/assets/smLogo.png";
import Link from "next/link";

export default function AuthSidePanel({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="flex w-full max-w-175 flex-col">
      <div className="relative z-10">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={logo}
            alt="ByteSpace Logo"
            width={24}
            height={24}
            className="h-6 w-6 object-contain"
          />
        </Link>
        <h1 className="mt-8 text-lg font-semibold text-white sm:text-xl">
          {title}
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-white/80 sm:text-base">
          {subtitle}
        </p>
      </div>

      {/* Illustration */}
      <div className="mt-8 w-full">
        <Image
          src={authImage}
          alt=""
          width={548}
          height={585}
          priority
          className="h-auto max-h-146.25] w-full max-w-137 object-contain object-left"
        />
      </div>
    </div>
  );
}
