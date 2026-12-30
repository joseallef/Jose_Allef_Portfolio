'use client';

import { Button } from '@components/commons/Button';
import { FormField } from '@components/commons/FormField';
import { IRepoGit } from '@services/types';
import React, { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { EmptySearch } from '../EmptySearch';
import { RepositoryItem } from '../RepositoryItem';

interface RepositoryListProps {
  repositories: IRepoGit[];
}

const PAGE_SIZE = 8;

const getCountMessage = (visible: number, total: number) => {
  if (visible < total) return `Mostrando ${visible} de ${total} repositórios`;
  return total === 1 ? '1 repositório' : `${total} repositórios`;
};

export const RepositoryList: React.FC<RepositoryListProps> = ({ repositories }) => {
  const [filter, setFilter] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const searchRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const handleFilter = (value: string) => {
    setFilter(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleClear = () => {
    handleFilter('');
    searchRef.current?.querySelector('input')?.focus();
  };

  // Leva o foco ao primeiro item novo, para quem usa teclado seguir de onde parou
  const showMore = () => {
    flushSync(() => setVisibleCount((count) => count + PAGE_SIZE));
    listRef.current?.querySelectorAll<HTMLElement>(':scope > li')[visibleCount]?.focus();
  };

  const term = filter.trim().toLowerCase();
  const filtered = repositories.filter(({ name, description }) =>
    `${name} ${description ?? ''}`.toLowerCase().includes(term)
  );
  const remaining = filtered.length - visibleCount;

  return (
    <div className="space-y-8">
      <div ref={searchRef} className="max-w-md">
        <FormField
          label="Buscar repositório"
          name="repository-filter"
          type="search"
          autoComplete="off"
          value={filter}
          onChange={(event) => handleFilter(event.target.value)}
        />
        <p className="mt-3 text-sm text-muted-foreground" role="status">
          {getCountMessage(Math.min(visibleCount, filtered.length), filtered.length)}
        </p>
      </div>

      <ul ref={listRef} className="divide-y divide-border border-t border-border empty:hidden">
        {filtered.slice(0, visibleCount).map((repository) => (
          <RepositoryItem key={repository.id} repository={repository} />
        ))}
      </ul>

      {filtered.length === 0 && term && <EmptySearch term={filter.trim()} onClear={handleClear} />}

      {repositories.length === 0 && !term && (
        <p className="border-t border-border py-10 text-muted-foreground">Nenhum repositório para mostrar.</p>
      )}

      {remaining > 0 && (
        <Button variant="outline" fullOnMobile onClick={showMore}>
          Mostrar mais ({remaining})
        </Button>
      )}
    </div>
  );
};
