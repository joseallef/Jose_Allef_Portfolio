import { Skeleton } from '@components/commons/Skeleton';
import React from 'react';

export const RepositorySkeleton: React.FC = () => {
  return (
    <div className="w-full space-y-10" role="status">
      <span className="sr-only">Carregando repositórios</span>
      <div className="flex items-center gap-4">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <Skeleton className="h-12 max-w-md rounded-xl" />
      <div className="divide-y divide-border border-t border-border">
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="space-y-3 py-7">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 max-w-sm" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </div>
  );
};
