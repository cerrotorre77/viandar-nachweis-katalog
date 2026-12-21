const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function Svg({ size = 20, children, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...rest}>
      {children}
    </svg>
  );
}

export const IconSearch = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Svg>
);

export const IconCheck = (p) => (
  <Svg strokeWidth={2.5} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Svg>
);

export const IconLock = (p) => (
  <Svg {...p}>
    <rect x="4" y="10" width="16" height="10" rx="2.5" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </Svg>
);

export const IconChevron = (p) => (
  <Svg strokeWidth={2.2} {...p}>
    <path d="m9 6 6 6-6 6" />
  </Svg>
);

export const IconBack = (p) => (
  <Svg strokeWidth={2.2} {...p}>
    <path d="m15 6-6 6 6 6" />
  </Svg>
);

export const IconBuilding = (p) => (
  <Svg {...p}>
    <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" />
  </Svg>
);

export const IconCap = (p) => (
  <Svg {...p}>
    <path d="m12 4 9 5-9 5-9-5 9-5Z" />
    <path d="M7 11.5V16c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.5" />
  </Svg>
);

export const IconShield = (p) => (
  <Svg {...p}>
    <path d="M12 3 4 6v6c0 4.4 3.4 8.2 8 9 4.6-.8 8-4.6 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);

export const IconInfo = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 16v-5M12 8h.01" />
  </Svg>
);

export const IconWarn = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v5M12 16h.01" />
  </Svg>
);

export const IconCard = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M7 10h5M7 14h8" />
  </Svg>
);

export const IconTicket = (p) => (
  <Svg {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M7 5v14M17 5v14M2.5 12h19" />
  </Svg>
);

export const IconQr = (p) => (
  <Svg strokeWidth={1.9} {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <path d="M14 14h3v3h-3zM20 14h1M14 20h3M20 19v2" />
  </Svg>
);

export const IconClipboard = (p) => (
  <Svg strokeWidth={1.7} {...p}>
    <rect x="5" y="4" width="14" height="17" rx="2.5" />
    <path d="M9 3h6v3H9z" />
    <path d="M9 11h6M9 15h4" />
  </Svg>
);

export const IconGear = (p) => (
  <Svg strokeWidth={1.7} {...p}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.6v2M12 19.4v2M4.6 12h-2M21.4 12h-2M6.4 6.4 5 5M19 19l-1.4-1.4M17.6 6.4 19 5M5 19l1.4-1.4" />
  </Svg>
);

export const IconDots = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="6" cy="12" r="1.9" />
    <circle cx="12" cy="12" r="1.9" />
    <circle cx="18" cy="12" r="1.9" />
  </svg>
);

export const IconClose = (p) => (
  <Svg strokeWidth={2.2} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
