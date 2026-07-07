// components/Icons.js — Unified SVG icon library (Lucide-style, stroke-based)

const defaults = { size: 24, color: 'currentColor', strokeWidth: 2 };

function Icon({ size, color, strokeWidth, children, className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

export function MapPinIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </Icon>
  );
}

export function PhoneIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </Icon>
  );
}

export function MailIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </Icon>
  );
}

export function ClockIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </Icon>
  );
}

export function TargetIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </Icon>
  );
}

export function ShieldIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </Icon>
  );
}

export function LightbulbIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <line x1="9" y1="18" x2="15" y2="18" />
      <line x1="10" y1="22" x2="14" y2="22" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </Icon>
  );
}

export function StarIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </Icon>
  );
}

export function SearchIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Icon>
  );
}

export function AlertTriangleIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </Icon>
  );
}

export function ZapIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </Icon>
  );
}

export function CalendarIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </Icon>
  );
}

export function CheckCircleIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </Icon>
  );
}

export function ArrowRightIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </Icon>
  );
}

export function DollarSignIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </Icon>
  );
}

export function TruckIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </Icon>
  );
}

export function UsersIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Icon>
  );
}

export function GlobeIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </Icon>
  );
}

export function PackageIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </Icon>
  );
}

export function AnchorIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="5" r="3" />
      <line x1="12" y1="22" x2="12" y2="8" />
      <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    </Icon>
  );
}

export function AwardIcon({ size = defaults.size, color = defaults.color, strokeWidth = defaults.strokeWidth, className }) {
  return (
    <Icon size={size} color={color} strokeWidth={strokeWidth} className={className}>
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </Icon>
  );
}
