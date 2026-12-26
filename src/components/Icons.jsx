const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const make = (paths) =>
  function Icon({ className = "size-[18px]", strokeWidth = 1.7 }) {
    return (
      <svg {...base} strokeWidth={strokeWidth} className={`shrink-0 ${className}`}>
        {paths}
      </svg>
    );
  };

export const ArrowUpRight = make(<path d="M7 17L17 7M9 7h8v8" />);
export const ArrowDown = make(<path d="M12 5v14M6 13l6 6 6-6" />);
export const Download = make(<path d="M12 4v11M7 10l5 5 5-5M5 20h14" />);
export const Send = make(<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />);
export const Pin = make(
  <>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </>
);
export const Mail = make(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </>
);
export const Github = make(
  <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.4 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C6 1.8 4.9 2.1 4.9 2.1a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.4 9c0 5.1 3 6.2 6 6.5a3 3 0 0 0-.9 2.4V22" />
);
export const LinkedinIn = make(<path d="M4 9v11M4 4.5v.01M9 20v-6.5a4 4 0 0 1 8 0V20M9 9v11" />);
export const LinkedinBox = make(
  <>
    <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
    <path d="M7 10v7M7 7v.01M11 17v-4a2.5 2.5 0 0 1 5 0v4M11 10v7" />
  </>
);
export const Network = make(
  <>
    <rect x="9" y="2" width="6" height="5" rx="1" />
    <rect x="2" y="17" width="6" height="5" rx="1" />
    <rect x="16" y="17" width="6" height="5" rx="1" />
    <path d="M12 7v5M5 17v-5h14v5" />
  </>
);
export const Code = make(<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />);
export const Shield = make(
  <>
    <path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5l8-3z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </>
);
export const Cap = make(
  <>
    <path d="M2 9l10-5 10 5-10 5-10-5z" />
    <path d="M6 11v5c3 2.5 9 2.5 12 0v-5" />
  </>
);
export const Book = make(
  <>
    <path d="M2 5c3-1.5 7-1.5 10 1 3-2.5 7-2.5 10-1v14c-3-1.5-7-1.5-10 1-3-2.5-7-2.5-10-1V5z" />
    <path d="M12 6v14" />
  </>
);
export const Person = ({ className }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden>
    <circle cx="24" cy="15" r="9" />
    <path d="M8 44c0-9 7-16 16-16s16 7 16 16" />
  </svg>
);
export const Copy = make(
  <>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </>
);
export const Check = make(<path d="M5 12.5l4.5 4.5L19 7.5" />);
