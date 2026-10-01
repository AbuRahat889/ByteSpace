import smLogo from "@/assets/smLogo.png";
import Image from "next/image";

export default function LoadingPage() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8 bg-[#0033FF]"
    >
      <div className="relative flex h-[132px] w-[132px] items-center justify-center">
        {/* soft pulsing glow */}
        <span className="bs-glow absolute inset-0 rounded-full bg-[#ccff00]/30 blur-2xl" />

        {/* expanding ripple rings */}
        <span className="bs-ripple absolute inset-0 rounded-full border border-[#ccff00]/60" />
        <span
          className="bs-ripple absolute inset-0 rounded-full border border-[#ccff00]/60"
          style={{ animationDelay: "0.9s" }}
        />

        {/* rotating arc */}
        <svg
          className="bs-spin absolute inset-0 h-full w-full"
          viewBox="0 0 132 132"
          fill="none"
          aria-hidden
        >
          <circle
            cx="66"
            cy="66"
            r="62"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="2"
          />
          <circle
            cx="66"
            cy="66"
            r="62"
            stroke="#ccff00"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="90 300"
          />
        </svg>

        {/* logo */}
        <Image
          src={smLogo}
          alt=""
          width={58}
          height={63}
          priority
          className="bs-logo relative"
        />
      </div>

      {/* bouncing dots */}
      <div className="flex items-center gap-2" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="bs-dot h-2 w-2 rounded-full bg-[#ccff00]"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      <span className="sr-only">Loading…</span>

      <style>{`
        @keyframes bs-spin { to { transform: rotate(360deg); } }
        @keyframes bs-logo {
          0%, 100% { transform: scale(1) translateY(0); }
          50%      { transform: scale(1.12) translateY(-4px); }
        }
        @keyframes bs-glow {
          0%, 100% { opacity: .35; transform: scale(.85); }
          50%      { opacity: .8;  transform: scale(1.1); }
        }
        @keyframes bs-ripple {
          0%   { transform: scale(.55); opacity: .8; }
          100% { transform: scale(1.25); opacity: 0; }
        }
        @keyframes bs-dot {
          0%, 80%, 100% { transform: translateY(0); opacity: .5; }
          40%           { transform: translateY(-8px); opacity: 1; }
        }
        .bs-spin   { animation: bs-spin 1.4s linear infinite; }
        .bs-logo   { animation: bs-logo 1.8s ease-in-out infinite; }
        .bs-glow   { animation: bs-glow 1.8s ease-in-out infinite; }
        .bs-ripple { animation: bs-ripple 1.8s ease-out infinite; }
        .bs-dot    { animation: bs-dot 1.1s ease-in-out infinite; }
 
        @media (prefers-reduced-motion: reduce) {
          .bs-spin, .bs-logo, .bs-glow, .bs-ripple, .bs-dot {
            animation-duration: 0.01ms;
            animation-iteration-count: 1;
          }
        }
      `}</style>
    </div>
  );
}
