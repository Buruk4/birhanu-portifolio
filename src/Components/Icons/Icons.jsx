const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

export const ArrowUpRight = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const ArrowRight = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ArrowDown = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </svg>
);

export const ArrowUp = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M12 19V5" />
    <path d="m5 12 7-7 7 7" />
  </svg>
);

export const Menu = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </svg>
);

export const Close = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="m6 6 12 12" />
    <path d="M18 6 6 18" />
  </svg>
);

export const Github = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

export const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export const Twitter = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.5L6.4 22H3.3l7.3-8.3L3 2h6.4l4.5 6L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z" />
  </svg>
);

export const Mail = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const Phone = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const MapPin = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const ExternalLink = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
  </svg>
);

export const Code = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="m16 18 6-6-6-6" />
    <path d="m8 6-6 6 6 6" />
  </svg>
);

export const Layers = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="m12 2 10 5-10 5L2 7l10-5Z" />
    <path d="m2 17 10 5 10-5" />
    <path d="m2 12 10 5 10-5" />
  </svg>
);

export const Server = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <rect x="2" y="3" width="20" height="7" rx="2" />
    <rect x="2" y="14" width="20" height="7" rx="2" />
    <path d="M6 6.5h.01" />
    <path d="M6 17.5h.01" />
  </svg>
);

export const Database = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5" />
    <path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3" />
  </svg>
);

export const Rocket = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2 0-2.8a2 2 0 0 0-3-.2Z" />
    <path d="M12 15 9 12a22 22 0 0 1 2-3.9A12.7 12.7 0 0 1 22 2a12.7 12.7 0 0 1-6.1 11A22 22 0 0 1 12 15Z" />
    <path d="M9 12H4s.5-2.8 2-4c1.7-1.3 4 0 4 0" />
    <path d="M12 15v5s2.8-.5 4-2c1.3-1.7 0-4 0-4" />
  </svg>
);

export const Palette = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M12 22a10 10 0 1 1 10-10c0 2.2-1.8 3-3 3h-2.2a2.8 2.8 0 0 0-2 4.8c.4.4.2 2.2-2.8 2.2Z" />
    <circle cx="7.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="10.5" cy="7" r="1" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="18" cy="11.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const Sparkles = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M12 3 13.9 8.1 19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    <path d="M5 3l.6 1.4L7 5l-1.4.6L5 7l-.6-1.4L3 5l1.4-.6L5 3Z" />
  </svg>
);

export const Send = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    <path d="M22 2 11 13" />
  </svg>
);

export const Check = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="m20 6-11 11-5-5" />
  </svg>
);

export const Briefcase = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

export const Globe = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
  </svg>
);

export const Download = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...strokeProps} {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
    <path d="M12 15V3" />
  </svg>
);
