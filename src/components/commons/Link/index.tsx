import { ArrowUpRight } from 'lucide-react';
import NextLink from 'next/link';
import React, { ReactNode } from 'react';

interface TextLinkProps {
  href: string;
  children: ReactNode;
}

const styles =
  'group/link inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-semibold underline decoration-muted-foreground/70 underline-offset-[6px] transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring';

const TextLink: React.FC<TextLinkProps> = ({ href, children }) => {
  const isExternal = href.startsWith('http');

  if (!isExternal) {
    return (
      <NextLink href={href} className={styles}>
        {children}
      </NextLink>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
      {children}
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        aria-hidden="true" />
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  );
};

export default TextLink;
