import Link from 'next/link';
import React, { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'outline';

const variants: Record<Variant, string> = {
  primary: 'bg-foreground text-background hover:bg-foreground/85 focus-visible:outline-ring',
  outline: 'border border-input hover:bg-accent focus-visible:outline-ring',
};

const getStyles = (variant: Variant) =>
  `inline-flex min-h-12 max-w-full shrink-0 items-center justify-center text-center rounded-full px-6 text-sm font-semibold transition duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60 ${variants[variant]}`;

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  children: ReactNode;
}

export const ButtonLink: React.FC<ButtonLinkProps> = ({ href, variant = 'primary', children }) => {
  return (
    <Link href={href} className={getStyles(variant)}>
      {children}
    </Link>
  );
};

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: Variant;
  fullOnMobile?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  fullOnMobile = false,
  type = 'button',
  children,
  ...props
}) => {
  return (
    <button {...props} type={type} className={`${getStyles(variant)} ${fullOnMobile ? 'w-full sm:w-auto' : ''}`}>
      {children}
    </button>
  );
};
