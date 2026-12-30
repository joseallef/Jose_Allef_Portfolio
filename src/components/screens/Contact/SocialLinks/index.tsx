import { profile } from '@content/home';
import { ArrowUpRight } from 'lucide-react';
import React from 'react';

const links = [
  { name: 'LinkedIn', detail: 'Perfil profissional', url: profile.linkedin },
  { name: 'GitHub', detail: 'Meus códigos', url: profile.github },
  { name: 'Instagram', detail: 'Meu dia a dia', url: profile.instagram },
];

export const SocialLinks: React.FC = () => {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {links.map(({ name, detail, url }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-sm py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span>
              <span className="block text-lg font-semibold transition-colors group-hover:text-link">{name}</span>
              <span className="text-muted-foreground">{detail}</span>
            </span>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-link"
              aria-hidden="true"
            />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  );
};
