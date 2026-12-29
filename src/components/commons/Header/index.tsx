'use client';

import Link from 'next/link';
import { useContext } from 'react';
import { ThemeApp } from '../../wrappers/context';
import NavBar from '../NavBar';
import { MobileMenu } from './MobileMenu';

export default function Header() {
  const { toggleTheme, themeApp } = useContext(ThemeApp);

  return (
    <header className="sticky top-0 z-50 -mx-4 border-b border-border bg-background/95 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
      <div className="flex h-16 items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="José Allef, página inicial"
            className="flex h-11 items-center text-3xl font-black tracking-tighter"
          >
            JA
          </Link>
        </div>

        <nav aria-label="Menu principal" className="hidden md:flex items-center gap-6">
          <NavBar />
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleTheme()}
            className="relative inline-flex h-10 w-16 items-center rounded-full border border-input bg-transparent shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            aria-label="Alternar tema"
          >
            <span className={`absolute top-1/2 left-[3px] flex h-7 w-7 items-center justify-center rounded-full bg-primary transition-all duration-300 -translate-y-1/2 ${themeApp === 'dark' ? 'translate-x-7' : 'translate-x-0'}`}>
              {themeApp === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              )}
            </span>
          </button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
