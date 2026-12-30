import { ButtonLink } from '@components/commons/Button';
import { WrapperMain } from '@components/commons/Main';
import { StatusScreen } from '@components/commons/StatusScreen';
import { NotFoundScene } from '@components/screens/NotFound/NotFoundScene';
import { PathTerminal } from '@components/screens/NotFound/PathTerminal';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Página não encontrada',
};

export default function NotFound() {
  return (
    <WrapperMain>
      <StatusScreen
        scene={<NotFoundScene />}
        title="Página não encontrada"
        description="O endereço pode ter mudado ou não existe mais."
        actions={
          <>
            <ButtonLink href="/">Voltar para o início</ButtonLink>
            <ButtonLink href="/projects" variant="outline">Ver projetos</ButtonLink>
          </>
        }
      >
        <PathTerminal />
      </StatusScreen>
    </WrapperMain>
  );
}
