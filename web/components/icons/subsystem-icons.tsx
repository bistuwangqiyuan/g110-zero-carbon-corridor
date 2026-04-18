import * as React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 24, props: IconProps) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
});

export const SolarIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <path d="M3 21h18" />
    <path d="M5 17l4-12h6l4 12" />
    <path d="M5 9h14M5 13h14M9 5v12M15 5v12" />
  </svg>
);

export const WindIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 9.8V3M14.1 13.2l5.4 3.7M9.9 13.2l-5.4 3.7" />
    <path d="M12 21v-3" />
  </svg>
);

export const StorageIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <rect x="3" y="6" width="16" height="13" rx="2" />
    <path d="M19 10h2v5h-2" />
    <path d="M7 10v5M11 10v5M15 10v5" />
  </svg>
);

export const ChargeIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <rect x="5" y="3" width="11" height="18" rx="2" />
    <path d="M16 8h2.5a1.5 1.5 0 0 1 1.5 1.5V14a1.5 1.5 0 0 1-3 0v-1" />
    <path d="M11 8l-2 4h3l-2 4" />
  </svg>
);

export const LampIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <path d="M12 2v20" />
    <path d="M7 6h10l-2 4H9l-2-4z" />
    <circle cx="6" cy="14" r="0.6" fill="currentColor" />
    <circle cx="18" cy="14" r="0.6" fill="currentColor" />
    <path d="M5 22h14" />
  </svg>
);

export const GridIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <path d="M3 21l5-15h2l5 15M19 21l-5-15h-2" />
    <path d="M5 11h7M9 16h11" />
    <path d="M14 6l-2-3-2 3" />
  </svg>
);

export const NationalIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <path d="M3 21h18" />
    <path d="M5 21V8l7-5 7 5v13" />
    <path d="M9 21v-6h6v6" />
  </svg>
);

export const HighwayIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <path d="M5 21l3-18h8l3 18" />
    <path d="M11 7h2M10 12h4M9 17h6" strokeDasharray="2 2" />
  </svg>
);

export const LeafIcon = ({ size = 24, ...props }: IconProps) => (
  <svg {...base(size, props)}>
    <path d="M11 20A7 7 0 0 1 9 6c4 0 8 0 11-3-1 8-4 17-9 17z" />
    <path d="M2 22c5-2 7-9 14-13" />
  </svg>
);

export const iconRegistry = {
  solar: SolarIcon,
  wind: WindIcon,
  storage: StorageIcon,
  charge: ChargeIcon,
  lamp: LampIcon,
  grid: GridIcon,
  national: NationalIcon,
  regional: NationalIcon,
  city: NationalIcon,
  highway: HighwayIcon,
  industry: GridIcon,
} as const;

export type IconKey = keyof typeof iconRegistry;
