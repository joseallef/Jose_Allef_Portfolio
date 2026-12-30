export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Usada no formulário e na rota /api/contact
export const validate = ({ name, email, message }: ContactFormData): ContactFormErrors => {
  const errors: ContactFormErrors = {};

  if (!name.trim()) errors.name = 'Escreva seu nome.';
  else if (name.trim().length < 2) errors.name = 'O nome precisa ter pelo menos 2 caracteres.';
  else if (name.length > 100) errors.name = 'O nome pode ter no máximo 100 caracteres.';

  if (!email.trim()) errors.email = 'Escreva seu e-mail.';
  else if (!EMAIL_REGEX.test(email) || email.length > 100) errors.email = 'Confira o e-mail digitado.';

  if (!message.trim()) errors.message = 'Escreva sua mensagem.';
  else if (message.trim().length < 3) errors.message = 'A mensagem está muito curta.';
  else if (message.length > 5000) errors.message = 'A mensagem pode ter no máximo 5000 caracteres.';

  return errors;
};
