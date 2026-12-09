import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

type IconProps = SVGProps<SVGSVGElement>;

export const LayersIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 2 2 7l10 5 10-5-10-5Z" />
    <path d="m2 17 10 5 10-5" />
    <path d="m2 12 10 5 10-5" />
  </svg>
);

export const GradCapIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c3 2 9 2 12 0v-5" />
  </svg>
);

export const BriefcaseIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M3 13h18" />
  </svg>
);

export const GamepadIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 11h4M8 9v4" />
    <circle cx="15" cy="12" r=".8" fill="currentColor" />
    <circle cx="18" cy="10" r=".8" fill="currentColor" />
    <path d="M17.3 5H6.7a4 4 0 0 0-3.96 3.43l-.73 5.1A3 3 0 0 0 7.1 15.9L9 14h6l1.9 1.9a3 3 0 0 0 5.09-2.37l-.73-5.1A4 4 0 0 0 17.3 5Z" />
  </svg>
);
