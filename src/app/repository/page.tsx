import { WrapperMain } from '@components/commons/Main';
import { PageHeader } from '@components/commons/PageHeader';
import { RepositoryContent } from '@components/screens/Repository/RepositoryContent';
import { RepositorySkeleton } from '@components/screens/Repository/RepositorySkeleton';
import { getPageMetadata } from '@content/metadata';
import { Suspense } from 'react';

export const metadata = getPageMetadata({
  title: 'Repositórios',
  description: 'Repositórios públicos de José Allef no GitHub.',
  path: '/repository',
});

// Refaz a página no máximo uma vez por hora
export const revalidate = 3600;

export default function Repository() {
  return (
    <WrapperMain>
      <PageHeader title="Repositórios" description="Meus códigos públicos no GitHub." />
      <Suspense fallback={<RepositorySkeleton />}>
        <RepositoryContent />
      </Suspense>
    </WrapperMain>
  );
}
