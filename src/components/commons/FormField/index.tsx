import React, { ChangeEvent } from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: 'text' | 'email' | 'search';
  autoComplete?: string;
  error?: string;
  multiline?: boolean;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  autoComplete,
  error,
  multiline = false,
}) => {
  const errorId = `${name}-error`;
  const fieldProps = {
    id: name,
    name,
    value,
    onChange,
    autoComplete,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: `w-full rounded-xl border bg-card px-4 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
      error ? 'border-error' : 'border-input hover:border-muted-foreground'
    }`,
  };

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea {...fieldProps} rows={6} className={`${fieldProps.className} block py-3`} />
      ) : (
        <input {...fieldProps} type={type} className={`${fieldProps.className} h-12`} />
      )}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
};
