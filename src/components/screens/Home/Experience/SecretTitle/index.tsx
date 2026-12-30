'use client';

import React, { useEffect, useRef, useState } from 'react';

// Cada peça começa e termina em "?", para a volta da animação não aparecer
const TILES = [
  ['?', '{', '7', '#', '?'],
  ['?', '<', 'A', '%', '?'],
  ['?', '/', '3', '*', '?'],
  ['?', '>', 'K', '&', '?'],
  ['?', '}', '9', '=', '?'],
];

export const SecretTitle: React.FC = () => {
  const titleRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // As peças giram uma vez cada vez que entram na tela
  useEffect(() => {
    if (!titleRef.current) return undefined;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={titleRef} className="flex gap-1.5" aria-hidden="true">
      {TILES.map((symbols, index) => (
        <span
          key={symbols[1]}
          className="block h-12 w-9 overflow-hidden rounded-md border border-border bg-card"
        >
          <span
            className={isVisible ? 'secret-roll block' : 'block'}
            style={{ '--delay': `${index * 140}ms` } as React.CSSProperties}
          >
            {symbols.map((symbol, position) => (
              <span key={position} className="flex h-12 items-center justify-center text-heading">
                {symbol}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
};
