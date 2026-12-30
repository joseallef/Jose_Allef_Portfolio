'use client';

import { SocialIcon } from '@components/commons/SocialIcon';
import { socialLinks } from '@content/home';
import React, { CSSProperties, useEffect, useRef, useState } from 'react';
import NavBar from '../../NavBar';

const DESKTOP_QUERY = '(min-width: 48rem)';

export const MobileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Com o menu aberto, a página atrás não rola nem recebe foco
  useEffect(() => {
    const header = menuRef.current?.closest('header');
    if (!isOpen || !header) return undefined;

    const root = document.documentElement;
    const behind = Array.from(header.parentElement?.children ?? []).filter((element) => element !== header);
    const desktop = window.matchMedia(DESKTOP_QUERY);

    const close = () => setIsOpen(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      buttonRef.current?.focus({ preventScroll: true });
    };
    const handleClick = (event: MouseEvent) => {
      if ((event.target as Element).closest('a')) close();
    };

    root.style.overflow = 'hidden';
    behind.forEach((element) => element.toggleAttribute('inert', true));
    document.addEventListener('keydown', handleKeyDown);
    header.addEventListener('click', handleClick);
    desktop.addEventListener('change', close);
    // Botão "voltar" do navegador
    window.addEventListener('popstate', close);

    return () => {
      root.style.overflow = '';
      behind.forEach((element) => element.toggleAttribute('inert', false));
      document.removeEventListener('keydown', handleKeyDown);
      header.removeEventListener('click', handleClick);
      desktop.removeEventListener('change', close);
      window.removeEventListener('popstate', close);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} data-open={isOpen} className="menu md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        className="-mr-2.5 flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-full transition duration-200 hover:bg-accent active:scale-90 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span className="menu-line h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
        <span className="menu-line h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
      </button>

      {/* Escurece a página e fecha o menu ao toque */}
      <div
        className="menu-backdrop absolute inset-x-0 top-full h-[calc(100dvh-4rem)] bg-black/40 dark:bg-black/70"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div
        id="mobile-menu"
        className="menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain rounded-b-3xl border-b border-border bg-background px-4 pb-3 pt-2 sm:px-6"
      >
        <nav aria-label="Menu principal">
          <NavBar orientation="vertical" />
        </nav>

        <ul
          className="menu-item flex flex-wrap gap-x-7 border-t border-border pt-3"
          style={{ '--index': 4 } as CSSProperties}
        >
          {socialLinks.map(({ name, url }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2 rounded-sm text-sm font-medium transition-opacity duration-200 active:opacity-60 focus-visible:outline-2 focus-visible:outline-ring"
              >
                <SocialIcon name={name} />
                {name}
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
