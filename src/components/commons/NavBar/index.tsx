'use client';

import { ArrowRight } from 'lucide-react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { CSSProperties } from 'react';

type ILink = {
  text: string;
  detail: string;
  url: string;
}
const links: ILink[] = [
  {
    text: 'Início',
    detail: 'Minha experiência e história',
    url: '/',
  },
  {
    text: 'Projetos',
    detail: 'Lugar Certo, AssinarPDF e outros',
    url: '/projects',
  },
  {
    text: 'Repositórios',
    detail: 'Meus códigos no GitHub',
    url: '/repository',
  },
  {
    text: 'Contato',
    detail: 'Mande uma mensagem',
    url: '/contact',
  },
];

interface NavBarProps {
  orientation?: 'horizontal' | 'vertical';
}

export default function NavBar({ orientation = 'horizontal' }: NavBarProps) {
  const pathname = usePathname();
  const isVertical = orientation === 'vertical';

  return (
    <ul className={isVertical ? 'divide-y divide-border' : 'flex items-center justify-center gap-7'}>
      {links.map(({ text, detail, url }, index) => {
        const isActive = url === '/' ? pathname === '/' : pathname.startsWith(url);
        const current = isActive ? 'page' : undefined;

        if (isVertical) {
          return (
            <li key={text} className="menu-item" style={{ '--index': index } as CSSProperties}>
              <NextLink
                href={url}
                aria-current={current}
                className="flex items-center justify-between gap-4 rounded-sm py-4 transition-opacity duration-200 active:opacity-60 focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span>
                  <span className="block text-item">{text}</span>
                  <span className="block text-sm text-muted-foreground">{detail}</span>
                </span>
                {isActive ? (
                  <span className="mx-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                )}
              </NextLink>
            </li>
          );
        }

        return (
          <li key={text}>
            <NextLink
              href={url}
              aria-current={current}
              className={`relative flex h-16 items-center rounded-sm text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring ${
                isActive ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground hover:text-foreground'
              }`}
            >
              {text}
              {isActive && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-foreground" aria-hidden="true" />}
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}
