import AuthSidePanel from "@/components/Auth/AuthSidePanel";
import SignupForm from "@/components/Auth/SignUp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up – ByteSpace",
};

export default function SignupPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0033e6]">
      {/* Background grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[80px_80px]"
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] flex-col gap-10 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:gap-12 lg:px-12 lg:py-10 xl:px-16">
        {/* Left */}
        <div className="flex w-full flex-1 items-center justify-center lg:min-w-0 lg:justify-start">
          <AuthSidePanel
            title="Sign up and come in"
            subtitle="The registration process is straightforward, uncomplicated, and
          efficient, allowing users to sign up quickly, easily, and at no cost."
          />
        </div>

        {/* Right */}
        <div className="flex w-full justify-center lg:w-115 lg:shrink-0 xl:w-125">
          <div className="w-full max-w-125 rounded-2xl bg-white p-6 shadow-xl sm:p-8 lg:p-10">
            <SignupForm />
          </div>
        </div>
      </div>
    </main>
  );
}
