'use client';

import { ThemeApp } from '@components/wrappers/context';
import { revealTheme } from '@components/wrappers/context/theme';
import React, { MouseEvent, useContext } from 'react';

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

// O desenho muda por CSS, a partir do data-theme do <html> (ver globals.css)
export const ThemeToggle: React.FC = () => {
  const { themeApp, toggleTheme } = useContext(ThemeApp);

  const handleClick = ({ currentTarget }: MouseEvent<HTMLButtonElement>) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    revealTheme(toggleTheme, left + width / 2, top + height / 2);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Tema escuro"
      aria-pressed={themeApp === 'dark'}
      className="flex h-11 w-11 md:-mr-2 items-center justify-center rounded-full transition duration-200 hover:bg-accent active:scale-90 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <svg viewBox="0 0 24 24" className="theme-icon h-7 w-7" aria-hidden="true">
        <mask id="theme-icon-mask">
          <rect width="24" height="24" fill="white" />
          <circle className="theme-icon-cut" cx="18" cy="6.5" r="7.5" fill="black" />
        </mask>
        <g mask="url(#theme-icon-mask)">
          <circle className="theme-icon-core" cx="12" cy="12" r="5.5" fill="currentColor" />
        </g>
        <g className="theme-icon-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {RAY_ANGLES.map((angle) => (
            <path key={angle} d="M12 1.5v2" transform={`rotate(${angle} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
};
