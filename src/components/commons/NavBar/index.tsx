'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

type ILink = {
  text: string;
  url: string;
}
const links: ILink[] = [
  {
    text: 'Home',
    url: '/',
  },
  {
    text: 'Projetos',
    url: '/projects',
  },
  {
    text: 'Repositórios',
    url: '/repository',
  },
  {
    text: 'Contato',
    url: '/contact',
  },
];

interface NavBarProps {
  orientation?: 'horizontal' | 'vertical';
  onNavigate?: () => void;
}

export default function NavBar({ orientation = 'horizontal', onNavigate }: NavBarProps) {
  const pathname = usePathname();
  const isVertical = orientation === 'vertical';

  return (
    <ul className={isVertical ? 'flex flex-col divide-y divide-border' : 'flex items-center justify-center gap-6'}>
      {links.map((link) => {
        const isActive = link.url === '/' ? pathname === '/' : pathname.startsWith(link.url);
        
        return (
          <li key={link.text}>
            <NextLink 
              href={link.url}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
              className={`font-medium transition-colors duration-200 ${isVertical ? 'flex min-h-12 items-center text-base' : 'text-sm'} ${
                isActive 
                  ? 'text-link' 
                  : 'text-muted-foreground hover:text-link'
              }`}
            >
              {link.text}
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}
