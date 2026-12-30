import { ButtonLink } from '@components/commons/Button';
import React from 'react';

export const ContactCta: React.FC = () => {
  return (
    <section className="flex w-full flex-col items-start gap-6 border-t border-border pt-12 md:flex-row md:items-center md:justify-between md:py-16">
      <div>
        <h2 className="text-heading">Contato</h2>
        <p className="mt-2 text-muted-foreground">
          Ficou com alguma dúvida ou quer trocar uma ideia? Mande uma mensagem.
        </p>
      </div>
      <ButtonLink href="/contact">Enviar mensagem</ButtonLink>
    </section>
  );
};
