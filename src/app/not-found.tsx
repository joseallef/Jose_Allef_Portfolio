import { ButtonLink } from '@components/commons/Button';
import { WrapperMain } from '@components/commons/Main';
import Image from 'next/image';

export default function Page404() {
  return (
    <WrapperMain>
      <Image src="/image/404.svg" alt="" width={320} height={240} unoptimized className="h-56 w-auto" />
      <h1 className="mt-8 text-center text-3xl font-extrabold tracking-tight">Página não encontrada</h1>
      <p className="mb-6 mt-3 text-center text-muted-foreground">O endereço pode ter mudado ou não existe mais.</p>
      <ButtonLink href="/">Voltar para o início</ButtonLink>
    </WrapperMain>
  );
}
