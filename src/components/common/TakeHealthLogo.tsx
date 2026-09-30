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
  showSlogan = true,
  className = ''
}) => {
  const isLight = variant === 'light'; // Light text for dark backgrounds (like sidebar)

  // Height and sizing scales
  const scales = {
    sm: { height: 28, sloganSize: 'text-[9px]', tracking: 'tracking-wider' },
    md: { height: 38, sloganSize: 'text-[10px]', tracking: 'tracking-widest' },
    lg: { height: 50, sloganSize: 'text-xs', tracking: 'tracking-widest' },
    xl: { height: 68, sloganSize: 'text-sm', tracking: 'tracking-widest' }
  };

  const currentScale = scales[size];

  if (variant === 'icon-only') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 44 44"
          width={currentScale.height}
          height={currentScale.height}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Rounded brand emblem */}
          <rect width="44" height="44" rx="12" fill={isLight ? '#134E39' : '#0B2A20'} />
          
          {/* TakeHealth Signature Leaf Badge */}
          <g transform="translate(6, 6) scale(0.72)">
            <path
              d="M6 34 C 8 20, 20 8, 38 4 C 36 18, 25 31, 6 34 Z"
              fill="#82C326"
            />
            <path
              d="M6 34 C 18 26, 31 16, 38 4 C 34 26, 20 32, 6 34 Z"
              fill="#52A721"
            />
            {/* White leaf vein */}
            <path
              d="M6.5 33.5 C 18 24, 28 14, 37.5 4.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    );
  }

  // Primary Colors matching the uploaded takehealth logo.png
  const takeColor = isLight ? '#FFFFFF' : '#086938';
  const healthColor = isLight ? '#8CE024' : '#82C326';
  const leafColor1 = isLight ? '#9AE82B' : '#72C22E';
  const leafColor2 = isLight ? '#66C718' : '#52A721';
  const regColor = isLight ? '#8CE024' : '#086938';

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      {/* Exact Official Vector Representation of takehealth logo.png */}
      <svg
        viewBox="0 0 460 140"
        height={currentScale.height}
        style={{ width: 'auto', display: 'block', overflow: 'visible' }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="TakeHealth"
      >
        <defs>
          <linearGradient id={`leafGrad-${variant}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={leafColor2} />
            <stop offset="65%" stopColor={leafColor1} />
            <stop offset="100%" stopColor={isLight ? '#B4F552' : '#88CF34'} />
          </linearGradient>
        </defs>

        {/* 1. Leaf Element: Arching gracefully over the "take" and "health" junction */}
        <g id="leaf-graphic">
          {/* Top curve of leaf */}
          <path
            d="M 226 62 C 230 40, 248 18, 286 14 C 304 12, 320 16, 328 19 C 314 30, 288 38, 226 62 Z"
            fill={`url(#leafGrad-${variant})`}
          />
          {/* Bottom curve of leaf */}
          <path
            d="M 226 62 C 255 47, 296 38, 328 19 C 316 35, 298 50, 272 52 C 248 54, 234 59, 226 62 Z"
            fill={leafColor2}
          />
          {/* White inner central vein */}
          <path
            d="M 227 61.5 C 257 46, 294 36, 325 20"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* 2. "take" Wordmark */}
        <g id="take-wordmark" fill={takeColor}>
          {/* t */}
          <path d="M 44 54 L 44 40 L 56 40 L 56 54 L 70 54 L 70 66 L 56 66 L 56 102 C 56 109 59 112 65 112 C 68 112 70 111 72 110 L 72 122 C 68 123 64 124 59 124 C 47 124 44 117 44 106 L 44 66 L 32 66 L 32 54 L 44 54 Z" />

          {/* a */}
          <path d="M 106 54 L 119 54 L 119 111 C 119 117 121 120 126 120 C 128 120 130 119 132 118 L 132 130 C 127 132 121 133 115 133 C 107 133 106 126 106 120 C 101 128 92 133 80 133 C 65 133 54 123 54 107 C 54 90 67 81 86 81 C 93 81 101 83 106 85 L 106 81 C 106 72 100 66 88 66 C 80 66 73 69 67 72 L 64 61 C 71 57 82 54 93 54 C 101 54 105 54 106 54 Z M 106 97 C 102 94 95 92 89 92 C 77 92 69 98 69 107 C 69 115 76 121 86 121 C 97 121 106 113 106 100 L 106 97 Z" />

          {/* k */}
          <path d="M 143 25 L 156 25 L 156 75 L 178 54 L 196 54 L 170 78 L 199 122 L 182 122 L 160 86 L 156 91 L 156 122 L 143 122 L 143 25 Z" />

          {/* e */}
          <path d="M 233 90 C 233 91 233 93 233 95 L 208 95 C 209 110 216 121 231 121 C 240 121 246 117 250 111 L 260 119 C 253 128 243 133 229 133 C 209 133 195 119 195 99 C 195 78 209 64 228 64 C 247 64 260 77 260 97 C 260 99 260 101 259 102 L 233 102 Z M 233 83 C 220 83 210 88 208 98 L 247 98 C 246 88 239 83 233 83 Z" />
        </g>

        {/* 3. "health" Wordmark */}
        <g id="health-wordmark" fill={healthColor}>
          {/* h */}
          <path d="M 267 25 L 280 25 L 280 74 C 285 68 295 64 305 64 C 320 64 329 74 329 89 L 329 122 L 316 122 L 316 93 C 316 83 311 77 301 77 C 291 77 280 84 280 97 L 280 122 L 267 122 L 267 25 Z" />

          {/* e */}
          <path d="M 364 90 C 364 91 364 93 364 95 L 339 95 C 340 110 347 121 362 121 C 371 121 377 117 381 111 L 391 119 C 384 128 374 133 360 133 C 340 133 326 119 326 99 C 326 78 340 64 359 64 C 378 64 391 77 391 97 C 391 99 391 101 390 102 L 364 102 Z M 364 83 C 351 83 341 88 339 98 L 378 98 C 377 88 370 83 364 83 Z" />

          {/* a */}
          <path d="M 416 64 L 429 64 L 429 111 C 429 117 431 120 436 120 C 438 120 440 119 442 118 L 442 130 C 437 132 431 133 425 133 C 417 133 416 126 416 120 C 411 128 402 133 390 133 C 375 133 364 123 364 107 C 364 90 377 81 396 81 C 403 81 411 83 416 85 L 416 81 C 416 72 410 66 398 66 C 390 66 383 69 377 72 L 374 61 C 381 57 392 54 403 54 C 411 54 415 54 416 64 Z M 416 97 C 412 94 405 92 399 92 C 387 92 379 98 379 107 C 379 115 386 121 396 121 C 407 121 416 113 416 100 L 416 97 Z" />

          {/* l */}
          <path d="M 446 25 L 459 25 L 459 111 C 459 117 461 120 467 120 C 469 120 471 119 473 118 L 473 130 C 468 132 462 133 455 133 C 447 133 446 126 446 120 L 446 25 Z" />

          {/* t */}
          <path d="M 486 54 L 486 40 L 499 40 L 499 54 L 513 54 L 513 66 L 499 66 L 499 102 C 499 109 502 112 508 112 C 511 112 513 111 515 110 L 515 122 C 511 123 507 124 502 124 C 490 124 487 117 487 106 L 487 66 L 474 66 L 474 54 L 486 54 Z" />

          {/* h */}
          <path d="M 522 25 L 535 25 L 535 74 C 540 68 550 64 560 64 C 575 64 584 74 584 89 L 584 122 L 571 122 L 571 93 C 571 83 566 77 556 77 C 546 77 535 84 535 97 L 535 122 L 522 122 L 522 25 Z" />
        </g>

        {/* 4. Registered Trademark ® */}
        <g id="trademark-reg" transform="translate(588, 30)" fill="none" stroke={regColor} strokeWidth="1.5">
          <circle cx="8" cy="8" r="7.5" />
          <path
            d="M 5.5 11.5 L 5.5 4.5 L 8.5 4.5 C 9.7 4.5 10.5 5.2 10.5 6.2 C 10.5 7.2 9.7 7.9 8.5 7.9 L 5.5 7.9 M 8 7.9 L 10.8 11.5"
            stroke={regColor}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Slogan matching brand standard */}
      {showSlogan && (
        <span
          className={`font-bold uppercase tracking-wider mt-0.5 ${currentScale.sloganSize} ${
            isLight ? 'text-[#8CE024]' : 'text-[#086938]'
          }`}
          style={{ letterSpacing: '0.12em' }}
        >
          Move Better. Feel Better. Live Fully.
        </span>
      )}
    </div>
  );
};
