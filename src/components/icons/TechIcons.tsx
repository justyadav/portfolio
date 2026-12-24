import type { SkillItem } from '../../config/portfolio';

export function TechIcon({
  iconId,
  className = 'w-7 h-7',
}: {
  iconId: SkillItem['iconId'];
  className?: string;
}) {
  switch (iconId) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.4S3.5 6 3.5 10.2s2.5 4.1 2.5 4.1h1.5v-2s-.1-2.5 2.4-2.5h4.1s2.3 0 2.3-2.2V4.3S16.6 2 11.9 2Zm-2.2 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#60A5FA"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.7s2.9.3 2.9-3.9-2.5-4.1-2.5-4.1h-1.5v2s.1 2.5-2.4 2.5h-4.1s-2.3 0-2.3 2.2v3.3S7.4 22 12.1 22Zm2.2-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FACC15"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#FACC15" />
          <path
            d="M10.8 17.6c0 1.2-.7 1.9-1.9 1.9-.8 0-1.4-.4-1.8-1l1.1-.7c.2.4.4.6.8.6.4 0 .7-.2.7-.9v-4.7h1.1v4.8Zm2.1.6c.4.7 1 1.1 1.9 1.1 1.2 0 2-.6 2-1.6 0-.9-.5-1.4-1.6-1.8l-.5-.2c-.6-.2-.9-.4-.9-.8 0-.4.3-.6.8-.6.5 0 .8.2 1 .6l1-.6c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.7-1.9 1.6 0 .9.5 1.4 1.6 1.8l.5.2c.6.2.9.4.9.8 0 .4-.4.7-1 .7-.6 0-1.1-.3-1.4-.8l-.9.7Z"
            fill="#09090B"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
            stroke="#4ADE80"
            strokeWidth="1.8"
            fill="rgba(74, 222, 128, 0.12)"
          />
          <path
            d="M10.2 15.2V8.8l3.8 6.4V8.8"
            stroke="#4ADE80"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'htmlcss':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill="#FB923C" fillOpacity="0.18" stroke="#FB923C" strokeWidth="1.6" />
          <path d="M8.5 8h7l-.3 3H9.5l.3 3 2.2.7 2.2-.7.2-1.8" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5C9.2 6.2 7.2 9.4 7.2 13c0 3.1 1.9 5.5 4.8 6.8 2.9-1.3 4.8-3.7 4.8-6.8 0-3.6-2-6.8-4.8-10.5Z"
            fill="#22C55E"
            fillOpacity="0.22"
            stroke="#22C55E"
            strokeWidth="1.6"
          />
          <path d="M12 6.5V21.5" stroke="#86EFAC" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#38BDF8" strokeWidth="1.6" fill="rgba(56,189,248,0.12)" />
          <path d="M5 6.5v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.5" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M5 12v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V12" stroke="#F59E0B" strokeWidth="1.6" />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="10" width="3" height="2.6" fill="#38BDF8" />
          <rect x="7.8" y="10" width="3" height="2.6" fill="#38BDF8" />
          <rect x="11.6" y="10" width="3" height="2.6" fill="#38BDF8" />
          <rect x="7.8" y="6.8" width="3" height="2.6" fill="#38BDF8" />
          <rect x="11.6" y="6.8" width="3" height="2.6" fill="#38BDF8" />
          <rect x="11.6" y="3.6" width="3" height="2.6" fill="#38BDF8" />
          <path
            d="M2.5 13.8h15.2c1.4 0 2.5-.8 3.3-1.9.6.8.7 2-.1 3-1.4 2.8-4.5 4.6-8.9 4.6-5.6 0-9.2-2.6-9.5-5.7Z"
            fill="#0EA5E9"
          />
        </svg>
      );

    case 'linux':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="#E4E4E7" strokeWidth="1.6" fill="rgba(255,255,255,0.04)" />
          <path d="M7.5 9.5 10.5 12l-3 2.5" stroke="#FACC15" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 14.5h4" stroke="#E4E4E7" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z"
            fill="#F97316"
            fillOpacity="0.18"
            stroke="#F97316"
            strokeWidth="1.6"
          />
          <circle cx="10.5" cy="9.5" r="1.4" fill="#F97316" />
          <circle cx="10.5" cy="15.5" r="1.4" fill="#F97316" />
          <circle cx="14.8" cy="12.5" r="1.4" fill="#F97316" />
          <path d="M10.5 10.9v3.2M11.6 10.3l2.2 1.5" stroke="#F97316" strokeWidth="1.4" />
        </svg>
      );

    case 'android':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5.5 14.5a6.5 6.5 0 0 1 13 0H5.5Z" fill="#3DDC84" fillOpacity="0.22" stroke="#3DDC84" strokeWidth="1.6" />
          <path d="M8.5 8.5 7 6M15.5 8.5 17 6" stroke="#3DDC84" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="9.6" cy="12" r="0.9" fill="#3DDC84" />
          <circle cx="14.4" cy="12" r="0.9" fill="#3DDC84" />
          <path d="M6.5 17.5h11" stroke="#3DDC84" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'discordpy':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M18.8 6.4A13.8 13.8 0 0 0 15.2 5l-.4.8a12.5 12.5 0 0 0-5.6 0L8.8 5a13.8 13.8 0 0 0-3.6 1.4C2.9 9.9 2.3 13.3 2.6 16.6a14 14 0 0 0 4.3 2.2l.9-1.5a9 9 0 0 1-1.4-.7l.3-.3c2.7 1.3 5.8 1.3 8.6 0l.3.3c-.4.3-.9.5-1.4.7l.9 1.5a14 14 0 0 0 4.3-2.2c.4-3.8-.6-7.2-2.6-10.2Z"
            fill="#818CF8"
            fillOpacity="0.22"
            stroke="#818CF8"
            strokeWidth="1.5"
          />
          <circle cx="9.4" cy="12.6" r="1.2" fill="#C7D2FE" />
          <circle cx="14.6" cy="12.6" r="1.2" fill="#C7D2FE" />
        </svg>
      );

    case 'pterodactyl':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M3.5 13.5 12 5l8.5 4.2-4.8 3.2L12 10.6l-3.4 3.4 5.9 2.6-2.5 2.4-8.5-5.5Z"
            fill="#A855F7"
            fillOpacity="0.24"
            stroke="#C084FC"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function PixelBlockIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path d="M8 1 14 4.5v7L8 15 2 11.5v-7L8 1Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2 4.5 8 8l6-3.5M8 8v7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
