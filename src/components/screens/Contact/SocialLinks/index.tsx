import { SocialIcon } from '@components/commons/SocialIcon';
import { socialLinks } from '@content/home';
import { ArrowUpRight } from 'lucide-react';
import React from 'react';

export const SocialLinks: React.FC = () => {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {socialLinks.map(({ name, detail, url }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-sm py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <SocialIcon name={name} className="h-6 w-6" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{name}</span>
              <span className="text-sm text-muted-foreground">{detail}</span>
            </span>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  );
};
