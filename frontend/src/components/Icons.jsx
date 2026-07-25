import React from "react";

/**
 * Themed line-icon set — replaces emoji across the app.
 * All icons are stroke-based, inherit color via currentColor,
 * and accept a `className` + `size` prop.
 */
const base = (size) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round"
});

export const HomeIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9a1 1 0 0 0 1 1H10v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V20h3.5a1 1 0 0 0 1-1v-9" />
  </svg>
);

export const MapIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M9 4.5 4 6.5v13l5-2 6 2 5-2v-13l-5 2-6-2Z" />
    <path d="M9 4.5v13M15 6.5v13" />
  </svg>
);

export const BookIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
    <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13Z" />
  </svg>
);

export const ChatIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M4 5h16v11H9l-4 4V5Z" />
    <circle cx="8.5" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const QuizIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M12 17.5v-1c0-1 .6-1.5 1.3-2 .8-.6 1.4-1.2 1.4-2.3A2.7 2.7 0 0 0 12 9.5a2.7 2.7 0 0 0-2.6 1.9" />
    <circle cx="12" cy="20.2" r="0.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="9" />
  </svg>
);

export const CardsIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <rect x="6" y="4" width="12" height="16" rx="2.2" transform="rotate(6 12 12)" opacity="0.5" />
    <rect x="5" y="4" width="12" height="16" rx="2.2" />
  </svg>
);

export const VideoIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <rect x="3" y="6" width="13" height="12" rx="2.2" />
    <path d="M16 10.3 21 7.5v9L16 13.7" />
  </svg>
);

export const TrophyIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 5H4.5A1.5 1.5 0 0 0 3 6.5 3.5 3.5 0 0 0 6.5 10H7M17 5h2.5A1.5 1.5 0 0 1 21 6.5 3.5 3.5 0 0 1 17.5 10H17" />
    <path d="M12 14v3M9 20.5h6M10 17.5h4v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2Z" />
  </svg>
);

export const RobotIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <rect x="5" y="9" width="14" height="10" rx="3" />
    <path d="M12 9V6" />
    <circle cx="12" cy="4.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="9" cy="14" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="14" r="1.1" fill="currentColor" stroke="none" />
    <path d="M9 17h6M3 12v3M21 12v3" />
  </svg>
);

export const SparkleIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" strokeWidth="1.4" />
    <path d="M12 8.5 13.2 11 15.7 12 13.2 13 12 15.5 10.8 13 8.3 12 10.8 11 12 8.5Z" fill="currentColor" stroke="none" />
  </svg>
);

export const RocketIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M12 15c-3 0-5-2-5-5 0-4.5 3-7.5 5-8.5 2 1 5 4 5 8.5 0 3-2 5-5 5Z" />
    <circle cx="12" cy="8.5" r="1.6" />
    <path d="M9 15l-2.5 2.5M15 15l2.5 2.5M10 17.5 9 21l3-1.5 3 1.5-1-3.5" />
  </svg>
);

export const UploadIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M12 15V4M8.5 7.5 12 4l3.5 3.5" />
    <path d="M4.5 15v3.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V15" />
  </svg>
);

export const GlobeIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 4 5.8 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.8-4-9s1.5-6.4 4-9Z" />
  </svg>
);

export const FolderIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4l2 2h8A1.5 1.5 0 0 1 20.5 9v8A1.5 1.5 0 0 1 19 18.5H5A1.5 1.5 0 0 1 3.5 17V7Z" />
  </svg>
);

export const CheckIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
  </svg>
);

export const CloseIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const MenuIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const WaveIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M8 13.5V6a1.5 1.5 0 0 1 3 0v5.5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11.2V6a1.5 1.5 0 0 1 3 0v9.5c0 3-2 6-6 6s-6-2.5-6.5-5L4 12.8c-.3-1 .1-1.8.9-2.1.8-.3 1.6.1 2 .9L8 13.5" />
  </svg>
);

export const ChartIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M4 20V10M10 20V4M16 20v-7M4 20h16" />
  </svg>
);

export const TargetIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const PointUpIcon = ({ size = 20, className = "" }) => (
  <svg {...base(size)} className={className}>
    <path d="M9 12V6.5a1.5 1.5 0 0 1 3 0V11" />
    <path d="M12 11V5.5a1.5 1.5 0 0 1 3 0V11" />
    <path d="M15 11.2V7a1.5 1.5 0 0 1 3 0v6.5c0 3-2 6.5-6 6.5s-6-3-6-5.5v-2.2c0-.9.7-1.6 1.5-1.6s1.5.7 1.5 1.6" />
  </svg>
);
