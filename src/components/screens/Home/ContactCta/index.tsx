import { ButtonLink } from '@components/commons/Button';
import React from 'react';

export const ContactCta: React.FC = () => {
  return (
    <section className="flex w-full flex-col items-start gap-6 rounded-2xl bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Contato</h2>
        <p className="mt-2">Ficou com alguma dúvida ou quer trocar uma ideia? Mande uma mensagem.</p>
      </div>
      <ButtonLink href="/contact" variant="light">Enviar mensagem</ButtonLink>
    </section>
  );
};
