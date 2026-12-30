'use client';

import { FormField } from '@components/commons/FormField';
import React, { ChangeEvent, FormEvent, useState } from 'react';
import { ContactFormData, ContactFormErrors, validate } from './validate';

type Status = 'idle' | 'loading' | 'success' | 'error' | 'limit';

const emptyForm: ContactFormData = { name: '', email: '', message: '' };

const statusMessages: Partial<Record<Status, string>> = {
  success: 'Mensagem enviada. Obrigado pelo contato!',
  error: 'Não foi possível enviar agora. Tente de novo mais tarde.',
  limit: 'Você já enviou várias mensagens. Tente de novo daqui a uma hora.',
};

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = ({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((previous) => ({ ...previous, [target.name]: target.value }));
    setErrors((previous) => ({ ...previous, [target.name]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const newErrors = validate(formData);
    setErrors(newErrors);

    const [firstInvalid] = Object.keys(newErrors);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData(emptyForm);
        setStatus('success');
      } else {
        setStatus(response.status === 429 ? 'limit' : 'error');
      }
    } catch {
      setStatus('error');
    }
  };

  const isLoading = status === 'loading';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <FormField label="Nome" name="name" autoComplete="name" value={formData.name} onChange={handleChange} error={errors.name} />
      <FormField label="E-mail" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} error={errors.email} />
      <FormField label="Mensagem" name="message" multiline value={formData.message} onChange={handleChange} error={errors.message} />

      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? 'Enviando...' : 'Enviar mensagem'}
      </button>

      <p role="status" className={status === 'success' ? 'text-success' : 'text-error'}>
        {statusMessages[status]}
      </p>
    </form>
  );
};
