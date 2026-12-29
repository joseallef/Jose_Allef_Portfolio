interface IHandleErrors {
  status: "success" | "error" | "info" | "warning";
  message: string;
}

const getMessage = (error: unknown): string | undefined => {
  if (typeof error !== 'object' || error === null) return undefined;

  const { message, response } = error as {
    message?: unknown;
    response?: { data?: { message?: unknown } };
  };
  // Prioriza a mensagem da resposta HTTP, exceto em instâncias de Error
  const candidates = error instanceof Error ? [message] : [response?.data?.message, message];

  return candidates.find((item): item is string => typeof item === 'string' && item.length > 0);
};

export const handleErrors = (error: unknown): IHandleErrors => ({
  message: getMessage(error) ?? 'An unknown error occurred',
  status: 'error',
});
