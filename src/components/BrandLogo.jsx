import React from 'react';

export default function BrandLogo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const markSize = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const titleSize = size === 'sm' ? 'text-xl sm:text-[22px]' : 'text-2xl sm:text-[26px]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Architectural Arch + Botanical Leaf Monogram */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${markSize} shrink-0`}
      >
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="12"
          stroke="#C5A47E"
          strokeOpacity={isLight ? '0.65' : '0.55'}
          strokeWidth="1.2"
        />
        {/* Minimalist Portal Arch */}
        <path
          d="M14 31V20.5C14 15.8 17.6 12 22 12C26.4 12 30 15.8 30 20.5V31"
          stroke={isLight ? '#FAF8F5' : '#1E1E1E'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Fine Gold Crossbar forming subtle 'A' */}
        <path
          d="M17 24.5H27"
          stroke="#C5A47E"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Sage Botanical Stem / Drop Accent */}
        <path
          d="M22 15.5C23.9 17.5 23.9 20.2 22 22C20.1 20.2 20.1 17.5 22 15.5Z"
          fill="#7A8B76"
        />
      </svg>

      <span className="flex flex-col">
        <span
          className={`font-serif ${titleSize} tracking-[0.15em] font-medium leading-none ${
            isLight ? 'text-[#FAF8F5]' : 'text-[#1E1E1E]'
          }`}
        >
          AURELIA
        </span>
        <span
          className={`text-[9.5px] tracking-[0.26em] uppercase font-medium mt-1 ${
            isLight ? 'text-[#C5A47E]' : 'text-[#7A8B76]'
          }`}
        >
          Derm &amp; Aesthetics
        </span>
      </span>
    </span>
  );
}
