import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative mx-auto flex min-h-screen items-center justify-center overflow-hidden bg-[#0038e6] px-6 text-white">
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.09)_1px,transparent_1px)] bg-size-[88px_88px] bg-center"
      />

      <section className="relative justify-center">
        {/* Giant 404 that fades into the background */}
        <h1
          aria-label="404"
          className="select-none bg-linear-to-b from-[#d6ff1f] from-30% to-[#d6ff1f]/0 to-85% bg-clip-text text-[clamp(9rem,32vw,24rem)] font-semibold leading-[0.85] tracking-tight text-transparent text-center flex justify-center"
        >
          404
        </h1>

        {/* Overlaps the bottom of the numerals */}
        <h2 className="-mt-[clamp(2.5rem,9vw,7rem)] text-center text-balance text-[clamp(2rem,5.5vw,4rem)] font-semibold leading-[1.1] tracking-tight">
          The page you are looking for doesn&rsquo;t exist
        </h2>

        <p className="mt-6 text-xs text-white/80 sm:text-sm text-center">
          Try to use a correct url or go back to homepage to start again
        </p>
        <div className="flex items-center justify-center w-full">
          <Link
            href="/"
            className="mt-8  rounded-full bg-[#d6ff1f] px-6 py-2.5 text-xs font-medium text-[#0a1a6b] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-sm"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
