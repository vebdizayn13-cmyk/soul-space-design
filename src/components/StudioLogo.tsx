import React from 'react';

interface StudioLogoProps {
  compact?: boolean;
}

export const StudioLogo: React.FC<StudioLogoProps> = ({ compact = false }) => {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9B38C]"
      aria-label="Soul-Space-Design — на початок"
    >
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#ECEAE4] transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <path
          d="M5 14.5L18 5L31 14.5V31H5V14.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M12.5 31V18.5H23.5V31"
          stroke="#C9B38C"
          strokeWidth="1.2"
        />
        <path
          d="M18 5V18.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle cx="18" cy="12" r="1.4" fill="#C9B38C" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[13px] font-medium tracking-[0.22em] text-[#ECEAE4] uppercase">
          Soul-Space-Design
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] tracking-[0.2em] text-[#9EB0A5] uppercase">
            Студія дизайну · Київ
          </span>
        )}
      </div>
    </a>
  );
};
