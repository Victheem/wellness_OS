import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light' | 'icon-only';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSlogan?: boolean;
  className?: string;
}

export const TakeHealthLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = ''
}) => {
  const scales = {
    sm: { height: 28 },
    md: { height: 38 },
    lg: { height: 50 },
    xl: { height: 68 }
  };
  const currentScale = scales[size];

  if (variant === 'icon-only') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 44 44"
          width={currentScale.height}
          height={currentScale.height}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="TakeHealth"
        >
          <rect width="44" height="44" rx="12" fill="#0B2A20" />
          <g transform="translate(6, 6) scale(0.72)">
            <path d="M6 34 C 8 20, 20 8, 38 4 C 36 18, 25 31, 6 34 Z" fill="#82C326" />
            <path d="M6 34 C 18 26, 31 16, 38 4 C 34 26, 20 32, 6 34 Z" fill="#52A721" />
            <path d="M6.5 33.5 C 18 24, 28 14, 37.5 4.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </span>
    );
  }

  return (
    <img
      src="/tklogo.png"
      alt="TakeHealth"
      height={currentScale.height}
      className={`inline-block object-contain ${className}`}
      style={{ height: currentScale.height, width: 'auto' }}
    />
  );
};
