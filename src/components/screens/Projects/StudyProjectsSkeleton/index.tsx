import { Skeleton } from '@components/commons/Skeleton';
import React from 'react';

export const StudyProjectsSkeleton: React.FC = () => {
  return (
    <div className="w-full py-10 md:py-16" role="status">
      <span className="sr-only">Carregando projetos de estudo</span>
      <Skeleton className="mb-8 h-9 w-64 md:mb-12 md:h-12 md:w-96" />
      <div className="divide-y divide-border border-t border-border">
        {[1, 2, 3].map((item) => (
          <div key={item} className="grid grid-cols-[min(6.5rem,36%)_minmax(0,1fr)] gap-x-5 py-6 md:grid-cols-[13rem_1fr] md:items-center md:gap-x-10 md:py-8">
            <Skeleton className="aspect-4/3 rounded-xl md:aspect-video md:rounded-2xl" />
            <div className="space-y-3">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 max-w-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
