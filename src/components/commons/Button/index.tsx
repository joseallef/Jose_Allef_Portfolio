import Link from 'next/link';
import React, { ReactNode } from 'react';

interface ButtonLinkProps {
  href: string;
  variant?: 'primary' | 'outline';
  children: ReactNode;
}

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring',
  outline: 'border border-input hover:bg-accent focus-visible:outline-ring',
};

export const ButtonLink: React.FC<ButtonLinkProps> = ({ href, variant = 'primary', children }) => {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 shrink-0 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]}`}
    >
      {children}
    </Link>
  );
};
