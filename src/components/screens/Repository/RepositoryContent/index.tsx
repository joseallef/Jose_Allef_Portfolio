import TextLink from '@components/commons/Link';
import { profile } from '@content/home';
import { getGithubData } from '@services/github';
import { CloudOff } from 'lucide-react';
import { Profile } from '../Profile';
import { RepositoryList } from '../RepositoryList';

export const RepositoryContent = async () => {
  const data = await getGithubData();

  if (!data) {
    return (
      <div className="flex w-full flex-col items-start border-t border-border py-10">
        <CloudOff className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
        <p className="mt-4 text-item">O GitHub não respondeu agora.</p>
        <p className="mt-1 text-muted-foreground">Tente de novo em alguns minutos ou veja direto no meu perfil.</p>
        <TextLink href={profile.github}>Ver no GitHub</TextLink>
      </div>
    );
  }

  return (
    <div className="w-full space-y-10">
      <Profile user={data.user} />
      <RepositoryList repositories={data.repositories} />
    </div>
  );
};
