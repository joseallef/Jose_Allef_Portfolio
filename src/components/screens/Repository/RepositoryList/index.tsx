'use client';

import { FormField } from '@components/commons/FormField';
import { IRepoGit } from '@services/types';
import React, { useState } from 'react';
import { RepositoryItem } from '../RepositoryItem';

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
    <div className="space-y-8">
      <div className="max-w-md">
        <FormField
          label="Buscar repositório"
          name="repository-filter"
          type="search"
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
        />
        <p className="mt-3 text-sm text-muted-foreground" role="status">
          {filtered.length === 1 ? '1 repositório' : `${filtered.length} repositórios`}
        </p>
      </div>

      <ul className="divide-y divide-border border-y border-border empty:hidden">
        {filtered.slice(0, visibleCount).map((repository) => (
          <RepositoryItem key={repository.id} repository={repository} />
        ))}
      </ul>

      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          className="flex h-12 w-full items-center justify-center rounded-full border border-input px-6 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
        >
          Mostrar mais ({remaining})
        </button>
      )}
    </div>
  );
};
