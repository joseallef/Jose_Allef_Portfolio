'use client';

import { Menu, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import NavBar from '../../NavBar';

export const MobileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  const Icon = isOpen ? X : Menu;

  return (
    <div ref={menuRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </button>

      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Menu principal"
          className="absolute inset-x-0 top-full border-b border-border bg-background px-4 py-2 shadow-lg sm:px-6"
        >
          <NavBar orientation="vertical" onNavigate={() => setIsOpen(false)} />
        </nav>
      )}
    </div>
  );
};
