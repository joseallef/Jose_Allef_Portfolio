import TextLink from '@components/commons/Link';
import { TagList } from '@components/commons/TagList';
import { IRepoGit } from '@services/types';
import { Star } from 'lucide-react';
import React from 'react';

interface RepositoryCardProps {
  repository: IRepoGit;
}

const toAbsoluteUrl = (url: string) => (/^https?:\/\//.test(url) ? url : `https://${url}`);

export const RepositoryCard: React.FC<RepositoryCardProps> = ({ repository }) => {
  const { name, description, language, homepage, html_url, stargazers_count } = repository;

  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-border p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 wrap-break-word text-lg font-bold tracking-tight">{name}</h2>
        {stargazers_count > 0 && (
          <p className="flex shrink-0 items-center gap-1 pt-1 text-sm text-muted-foreground">
            <Star className="h-4 w-4" aria-hidden="true" />
            {stargazers_count}
            <span className="sr-only">estrelas</span>
          </p>
        )}
      </div>
      {description && <p className="text-sm leading-relaxed text-muted-foreground wrap-break-word">{description}</p>}
      {language && <TagList items={[language]} />}
      <div className="mt-auto flex flex-wrap gap-x-5">
        <TextLink href={html_url}>Ver código</TextLink>
        {homepage && <TextLink href={toAbsoluteUrl(homepage)}>Visitar site</TextLink>}
      </div>
    </li>
  );
};
