import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;

function Base({ children, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      {children}
    </svg>
  );
}

/** Marca Softdotpro (anéis) redesenhada em vetor. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="none" stroke="#CBD5E1" strokeWidth="3.5" />
      <path d="M29 9.5 A22.5 22.5 0 0 0 29 54.5" fill="none" stroke="#03C6F0" strokeWidth="6" strokeLinecap="round" />
      <path d="M35 9.5 A22.5 22.5 0 0 1 54.3 28" fill="none" stroke="#8CE88B" strokeWidth="6" strokeLinecap="round" />
      <path d="M54.3 36 A22.5 22.5 0 0 1 35 54.5" fill="none" stroke="#8CE88B" strokeWidth="6" strokeLinecap="round" />
      <circle cx="32" cy="32" r="10.5" fill="none" stroke="#8CE88B" strokeWidth="4.5" />
      <circle cx="32" cy="32" r="4.6" fill="#03C6F0" />
    </svg>
  );
}

export const IconBuilding = (p: P) => (
  <Base {...p}><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /><path d="M16 9h2a2 2 0 0 1 2 2v10" /><path d="M8 7h4M8 11h4M8 15h4M3 21h18" /></Base>
);
export const IconBot = (p: P) => (
  <Base {...p}><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 4v4M9 13v1M15 13v1M9.5 17h5" /><circle cx="12" cy="3.5" r="1" /></Base>
);
export const IconBriefcase = (p: P) => (
  <Base {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" /></Base>
);
export const IconPhone = (p: P) => (
  <Base {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" /></Base>
);
export const IconCamera = (p: P) => (
  <Base {...p}><path d="M2 8a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z" /><path d="m17 10 5-3v10l-5-3" /><circle cx="9.5" cy="12" r="2.5" /></Base>
);
export const IconChip = (p: P) => (
  <Base {...p}><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" rx="1" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></Base>
);
export const IconCheck = (p: P) => (
  <Base {...p}><path d="M20 6 9 17l-5-5" /></Base>
);
export const IconArrow = (p: P) => (
  <Base {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Base>
);
export const IconShield = (p: P) => (
  <Base {...p}><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></Base>
);
export const IconCloud = (p: P) => (
  <Base {...p}><path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.5 11 4 4 0 0 1 17.5 19Z" /></Base>
);
export const IconHeadset = (p: P) => (
  <Base {...p}><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><rect x="2.5" y="13" width="4.5" height="7" rx="2" /><rect x="17" y="13" width="4.5" height="7" rx="2" /><path d="M19 20c0 1.5-2 2-5 2" /></Base>
);
export const IconPlug = (p: P) => (
  <Base {...p}><path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0Z" /><path d="M12 17v5" /></Base>
);
export const IconFace = (p: P) => (
  <Base {...p}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M9 9.5v.5M15 9.5v.5M9.5 15a3.5 3.5 0 0 0 5 0" /></Base>
);
export const IconWhats = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm0-21.6A11.8 11.8 0 0 0 1.9 17.9L.2 24l6.3-1.7A11.8 11.8 0 1 0 12 .2Z" />
  </svg>
);
export const IconApple = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z" />
  </svg>
);
export const IconPlay = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" fill="#00D7FE" />
    <path d="m16.8 8.6-3.4 3.4-9.8-10.2c.2-.1.5-.1.8 0l12.4 6.8Z" fill="#00F076" />
    <path d="m16.8 15.4-12.4 6.8c-.3.1-.6.1-.8 0L13.4 12l3.4 3.4Z" fill="#FF3A44" />
    <path d="M20.4 10.6c.8.4.8 1.6 0 2.1l-3.6 2.7L13.4 12l3.4-3.4 3.6 2Z" fill="#FFD500" />
  </svg>
);
export const IconPackage = (p: P) => (
  <Base {...p}><path d="m21 8-9-5-9 5v8l9 5 9-5Z" /><path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5" /></Base>
);
export const IconDoor = (p: P) => (
  <Base {...p}><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18" /><circle cx="15" cy="12" r="1" /></Base>
);
export const IconCalendar = (p: P) => (
  <Base {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></Base>
);
export const IconVote = (p: P) => (
  <Base {...p}><path d="m9 12 2 2 4-4" /><path d="M5 7h14l-1 13H6Z" /><path d="M8 7V4h8v3" /></Base>
);
export const IconClock = (p: P) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Base>
);
export const IconChart = (p: P) => (
  <Base {...p}><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" /></Base>
);
export const IconLock = (p: P) => (
  <Base {...p}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Base>
);
export const IconPlus = (p: P) => (
  <Base {...p}><path d="M12 5v14M5 12h14" /></Base>
);
export const IconWave = (p: P) => (
  <Base {...p}><path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0" /></Base>
);
