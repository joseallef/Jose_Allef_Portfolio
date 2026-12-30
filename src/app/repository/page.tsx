import TextLink from '@components/commons/Link';
import { WrapperMain } from '@components/commons/Main';
import { PageHeader } from '@components/commons/PageHeader';
import { Profile } from '@components/screens/Repository/Profile';
import { RepositoryList } from '@components/screens/Repository/RepositoryList';
import { profile } from '@content/home';
import { getGithubData } from '@services/github';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Repositórios',
  description: 'Repositórios públicos de José Allef no GitHub.',
  alternates: { canonical: '/repository' },
};

export default async function Repository() {
  const data = await getGithubData();

  return (
    <WrapperMain>
      <PageHeader title="Repositórios" description="Meus códigos públicos no GitHub." />

      {data ? (
        <div className="w-full space-y-10">
          <Profile user={data.user} />
          <RepositoryList repositories={data.repositories} />
        </div>
      ) : (
        <div className="w-full rounded-2xl border border-border p-6">
          <p>Não foi possível carregar os repositórios agora.</p>
          <TextLink href={profile.github}>Ver no GitHub</TextLink>
        </div>
      )}
    </WrapperMain>
  );
}
