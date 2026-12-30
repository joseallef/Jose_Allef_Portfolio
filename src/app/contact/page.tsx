import { WrapperMain } from '@components/commons/Main';
import { PageHeader } from '@components/commons/PageHeader';
import { ContactForm } from '@components/screens/Contact/ContactForm';
import { SocialLinks } from '@components/screens/Contact/SocialLinks';
import { getPageMetadata } from '@content/metadata';

export const metadata = getPageMetadata({
  title: 'Contato',
  description: 'Envie uma mensagem para José Allef ou encontre seus perfis nas redes.',
  path: '/contact',
});

export default function Contact() {
  return (
    <WrapperMain>
      <PageHeader title="Contato" description="Mande uma mensagem pelo formulário ou me encontre nas redes." />

      <div className="grid w-full grid-cols-1 gap-14 lg:grid-cols-[3fr_2fr] lg:gap-24">
        <section aria-labelledby="mensagem">
          <h2 id="mensagem" className="mb-6 text-item">Mensagem</h2>
          <ContactForm />
        </section>
        <section aria-labelledby="redes">
          <h2 id="redes" className="mb-6 text-item">Redes</h2>
          <SocialLinks />
        </section>
      </div>
    </WrapperMain>
  );
}
