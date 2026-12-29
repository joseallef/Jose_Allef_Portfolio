import TextLink from '@components/commons/Link';
import { IUserGit } from '@services/types';
import Image from 'next/image';
import React from 'react';

interface ProfileProps {
  user: IUserGit;
}

export const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
      <div className="flex items-center gap-4">
        <Image
          src={user.avatar_url}
          alt=""
          width={128}
          height={128}
          className="h-16 w-16 rounded-full border-2 border-primary/20 object-cover"
        />
        <div>
          <p className="text-lg font-bold">@{user.login}</p>
          <p className="text-sm text-muted-foreground">
            {user.public_repos} repositórios, {user.followers} seguidores
          </p>
        </div>
      </div>
      <TextLink href={user.html_url}>Ver perfil no GitHub</TextLink>
    </div>
  );
};
