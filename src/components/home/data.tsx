import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const CUTOUT = "#f7f7f7"; // must match the PartnerLogos background

const base = {
  viewBox: "0 0 32 32",
  width: 32,
  height: 32,
  fill: "currentColor",
  "aria-hidden": true,
} as const;

export const avatars = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/46.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
];

export function WavesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="16" cy="16" r="15" />
      <g stroke={CUTOUT} strokeWidth="1.8" strokeLinecap="round" fill="none">
        <path d="M2 11c5-3 9 3 14 0s9 3 14 0" />
        <path d="M2 16c5-3 9 3 14 0s9 3 14 0" />
        <path d="M3 21c5-3 9 3 13 0s8 3 13 0" />
      </g>
    </svg>
  );
}

export function SunburstIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="16"
            y1="2.500"
            x2="16"
            y2="8.500"
            transform={`rotate(${i * 30} 16 16)`}
          />
        ))}
      </g>
    </svg>
  );
}

export function BoltIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="16" cy="16" r="15" />
      <path
        d="M18.500 5 9 17.500h6L13.500 27 23 14h-6l1.500-9Z"
        fill={CUTOUT}
      />
    </svg>
  );
}

export function DotsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="16" cy="16" r="15" />
      <g fill={CUTOUT}>
        <circle cx="16" cy="8.500" r="3.200" />
        <circle cx="16" cy="23.500" r="3.200" />
        <circle cx="8.500" cy="16" r="3.200" />
        <circle cx="23.500" cy="16" r="3.200" />
      </g>
    </svg>
  );
}

export function RingsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="16" cy="16" r="15" />
      <g fill="none" stroke={CUTOUT} strokeWidth="1">
        {[3, 5.5, 8, 10.5, 13].map((r) => (
          <circle key={r} cx={16 + (13 - r) * 0.15} cy={16} r={r} />
        ))}
      </g>
    </svg>
  );
}
