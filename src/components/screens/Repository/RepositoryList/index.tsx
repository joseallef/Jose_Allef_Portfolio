'use client';

import { IRepoGit } from '@services/types';
import React, { useState } from 'react';
import { RepositoryCard } from '../RepositoryCard';

interface RepositoryListProps {
  repositories: IRepoGit[];
}

const PAGE_SIZE = 8;

export const RepositoryList: React.FC<RepositoryListProps> = ({ repositories }) => {
  const [filter, setFilter] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const term = filter.trim().toLowerCase();
  const filtered = repositories.filter(({ name, description }) =>
    `${name} ${description ?? ''}`.toLowerCase().includes(term)
  );
  const remaining = filtered.length - visibleCount;

  return (
    <div className="space-y-6">
      <div className="max-w-md">
        <label htmlFor="repository-filter" className="mb-2 block text-sm font-medium">
          Buscar repositório
        </label>
        <input
          id="repository-filter"
          type="search"
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Digite o nome"
          className="h-11 w-full rounded-md border border-input bg-background px-3 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:text-sm"
        />
        <p className="mt-2 text-sm text-muted-foreground" role="status">
          {filtered.length === 1 ? '1 repositório' : `${filtered.length} repositórios`}
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {filtered.slice(0, visibleCount).map((repository) => (
          <RepositoryCard key={repository.id} repository={repository} />
        ))}
      </ul>

      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          className="mx-auto flex h-11 w-full items-center justify-center rounded-md border border-input px-6 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
        >
          Mostrar mais ({remaining})
        </button>
      )}
    </div>
  );
};
