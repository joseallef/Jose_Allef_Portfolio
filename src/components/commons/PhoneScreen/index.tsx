import Image from 'next/image';
import React from 'react';

interface PhoneScreenProps {
  name: string;
  alt: string;
  className?: string;
}

const themes = ['light', 'dark'] as const;

export const PhoneScreen: React.FC<PhoneScreenProps> = ({ name, alt, className = '' }) => {
  return (
    <div className={`w-[62%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-border shadow-lg sm:w-auto ${className}`}>
      {themes.map((theme) => (
        <Image
          key={theme}
          src={`/image/projects/lugar-certo-${name}-${theme}.webp`}
          alt={alt}
          width={740}
          height={1648}
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 62vw"
          className={`h-auto w-full ${theme === 'light' ? 'dark:hidden' : 'hidden dark:block'}`}
        />
      ))}
    </div>
  );
};
