import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;
const common = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "black",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function DesignIcon(props: IconProps) {
  return (
    <svg {...common} {...props}>
      <path d="M14 4 4 14v6h6L20 10l-6-6Z" />
      <path d="m14.500 6.500 3 3" />
    </svg>
  );
}

export function DevelopmentIcon(props: IconProps) {
  return (
    <svg {...common} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function ITSoftwareIcon(props: IconProps) {
  return (
    <svg {...common} {...props}>
      <rect x="3" y="5" width="18" height="12" rx="1.5" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export function BusinessIcon(props: IconProps) {
  return (
    <svg {...common} {...props}>
      <rect x="3" y="9" width="18" height="11" rx="1.5" />
      <path d="M8 9V6.500A2.500 2.500 0 0 1 10.500 4h3A2.500 2.500 0 0 1 16 6.500V9" />
    </svg>
  );
}

export function MarketingIcon(props: IconProps) {
  return (
    <svg {...common} {...props}>
      <path d="M3 10v4h4l5 4V6L7 10H3Z" />
      <path d="M16 9.500a4 4 0 0 1 0 5M19 7a7.500 7.500 0 0 1 0 10" />
    </svg>
  );
}

export function PhotographyIcon(props: IconProps) {
  return (
    <svg {...common} {...props}>
      <path d="M4 8h3l1.500-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.500" />
    </svg>
  );
}
