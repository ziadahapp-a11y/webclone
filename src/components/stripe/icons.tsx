import type { CSSProperties } from "react";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

export function StripeLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 25" fill="none">
      <path
        d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 01-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.12.87V6.43h3.76l.08 1.03a4.29 4.29 0 013.23-1.37c2.79 0 5.46 2.44 5.46 7.56 0 5.38-2.55 7.65-5.49 7.65zm-.95-11.74c-.96 0-1.54.34-1.97.81l.02 6.12c.4.44.98.78 1.95.78 1.52 0 2.54-1.65 2.54-3.87 0-2.15-1.05-3.84-2.54-3.84zM28.24 5.07c-1.44 0-2.33.67-2.33 1.98 0 1.29.89 1.98 2.33 1.98 1.43 0 2.33-.69 2.33-1.98 0-1.31-.9-1.98-2.33-1.98zm-2.07 15.15V6.43h4.12v13.79h-4.12zM18.19 20.3c-2.94 0-4.85-1.51-4.85-5.13V9.17H11.1V6.43h2.24V2.86l4.12-.87v4.44h3.01V9.17H17.46v5.69c0 1.38.56 2.05 1.75 2.05.45 0 .95-.08 1.26-.2v3.26c-.5.2-1.45.33-2.28.33zM5.54 6.43h3.52l.11 1.54c.53-1.03 1.59-1.79 3.1-1.79.4 0 .75.06 1.01.14v3.6a4.44 4.44 0 00-1.22-.17c-1.17 0-2.15.52-2.52 1.63V20.3H5.54V6.43z"
        fill="#635bff"
      />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PaymentsIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5" />
      <rect x="5" y="14" width="4" height="1.5" rx="0.75" fill="currentColor" />
    </svg>
  );
}

export function BillingIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function RadarIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <path d="M12 12L19 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IssuingIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="7" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 10h5M13 14h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ConnectIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none">
      <circle cx="5" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="19" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="19" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12h4M14 6l-2 3M14 18l-2-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
