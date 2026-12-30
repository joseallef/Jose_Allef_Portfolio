import TextLink from '@components/commons/Link';
import { IRepoGit } from '@services/types';
import { Star } from 'lucide-react';
import React from 'react';

interface RepositoryItemProps {
  repository: IRepoGit;
}

const toAbsoluteUrl = (url: string) => (/^https?:\/\//.test(url) ? url : `https://${url}`);

export const RepositoryItem: React.FC<RepositoryItemProps> = ({ repository }) => {
  const { name, description, language, homepage, html_url, stargazers_count } = repository;

  return (
    <li tabIndex={-1} className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring grid grid-cols-1 gap-x-10 gap-y-2 py-6 md:grid-cols-[1fr_auto] md:items-center md:py-7">
      <div className="min-w-0">
        <h2 className="wrap-break-word text-item">{name}</h2>
        {description && (
          <p className="mt-1 max-w-2xl leading-relaxed text-muted-foreground wrap-break-word">{description}</p>
        )}
        <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
          {language && <span>{language}</span>}
          {stargazers_count > 0 && (
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              {stargazers_count}
              <span className="sr-only">{stargazers_count === 1 ? 'estrela' : 'estrelas'}</span>
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-x-6 md:flex-row-reverse">
        <TextLink href={html_url}>Ver código</TextLink>
        {homepage && <TextLink href={toAbsoluteUrl(homepage)}>Visitar site</TextLink>}
      </div>
    </li>
  );
};
