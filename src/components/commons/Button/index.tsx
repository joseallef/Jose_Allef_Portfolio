import Link from 'next/link';
import React, { ReactNode } from 'react';

interface ButtonLinkProps {
  href: string;
  variant?: 'primary' | 'outline' | 'light';
  children: ReactNode;
}

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring',
  outline: 'border border-input hover:bg-accent focus-visible:outline-ring',
  light: 'bg-white text-primary-700 hover:bg-primary-50 focus-visible:outline-white',
};

export const ButtonLink: React.FC<ButtonLinkProps> = ({ href, variant = 'primary', children }) => {
  return (
    <Link
      href={href}
      className={`inline-flex h-11 shrink-0 items-center justify-center rounded-md px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]}`}
    >
      {children}
    </Link>
  );
};
