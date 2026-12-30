'use client';

import { Button } from '@components/commons/Button';
import { FormField } from '@components/commons/FormField';
import React, { ChangeEvent, FormEvent, useState } from 'react';
import { ContactFormData, ContactFormErrors, validate } from './validate';

type Status = 'idle' | 'loading' | 'success' | 'error' | 'limit';

const emptyForm: ContactFormData = { name: '', email: '', message: '' };

const statusMessages: Partial<Record<Status, string>> = {
  loading: 'Enviando...',
  success: 'Mensagem enviada. Obrigado pelo contato!',
  error: 'Não foi possível enviar agora. Tente de novo mais tarde.',
  limit: 'Você já enviou várias mensagens. Tente de novo daqui a uma hora.',
};

const statusStyles: Partial<Record<Status, string>> = {
  loading: 'sr-only',
  success: 'text-success',
  error: 'text-error',
  limit: 'text-error',
};

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const isLoading = status === 'loading';

  const handleChange = ({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((previous) => ({ ...previous, [target.name]: target.value }));
    setErrors((previous) => ({ ...previous, [target.name]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;
    setStatus('idle');

    const form = event.currentTarget;
    const website = new FormData(form).get('website');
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
        body: JSON.stringify({ ...formData, website }),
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

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <FormField label="Nome" name="name" autoComplete="name" value={formData.name} onChange={handleChange} error={errors.name} />
      <FormField label="E-mail" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} error={errors.email} />
      <FormField label="Mensagem" name="message" multiline value={formData.message} onChange={handleChange} error={errors.message} />

      {/* Armadilha para robôs: pessoas não veem este campo */}
      <div className="hidden" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" aria-disabled={isLoading} fullOnMobile>
        {isLoading ? 'Enviando...' : 'Enviar mensagem'}
      </Button>

      <p role="status" className={statusStyles[status]}>
        {statusMessages[status]}
      </p>
    </form>
  );
};
