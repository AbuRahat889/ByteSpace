"use client";

import { useId, useState } from "react";

type Status = "idle" | "loading" | "error";

export default function SignupForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          password,
        }),
      });

      if (!res.ok) {
        throw new Error("Signup failed");
      }

      window.location.href = "/dashboard";
    } catch {
      setStatus("error");
      setError("Something went wrong creating your account. Please try again.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <div className="w-full">
      <p className="text-xs font-medium text-[#0033e6]">Create an Account</p>

      <h2 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
        Welcome to ByteSpace
      </h2>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-7 flex flex-col gap-5 sm:mt-8"
      >
        {/* Full Name */}
        <div>
          <label htmlFor={nameId} className="text-xs font-medium text-gray-700">
            Full Name
          </label>

          <input
            id={nameId}
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jamie Davis"
            className="mt-1.5 h-11 w-full rounded-lg border border-gray-300 px-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#0033e6] focus:ring-1 focus:ring-[#0033e6]"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor={emailId}
            className="text-xs font-medium text-gray-700"
          >
            Email
          </label>

          <input
            id={emailId}
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="designer@example.com"
            className="mt-1.5 h-11 w-full rounded-lg border border-gray-300 px-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#0033e6] focus:ring-1 focus:ring-[#0033e6]"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor={passwordId}
            className="text-xs font-medium text-gray-700"
          >
            Password
          </label>

          <div className="relative mt-1.5">
            <input
              id={passwordId}
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-11 w-full rounded-lg border border-gray-300 px-4 pr-11 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#0033e6] focus:ring-1 focus:ring-[#0033e6]"
            />

            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 transition hover:text-gray-600"
            >
              {showPassword ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path
                    d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.24 4.24M9.9 4.24A10.4 10.4 0 0 1 12 4c6 0 10 7 10 7a17.2 17.2 0 0 1-3.16 4.02M6.6 6.6C4.15 8.2 2 12 2 12a17.3 17.3 0 0 0 5 5.24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path
                    d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-2 h-11 rounded-full bg-[#ccff00] text-sm font-medium text-black transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Creating account…" : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-gray-500">
        Already have an account?{" "}
        <a
          href="/sign-in"
          className="font-medium text-[#0033e6] hover:underline"
        >
          Login
        </a>
      </p>
    </div>
  );
}
