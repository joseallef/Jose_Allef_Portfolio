const WINDOW = 60 * 60 * 1000;
const MAX_MESSAGES = 3;

// Fica na memória de cada instância do servidor: segura repetições rápidas, mas não é um limite global
const sentAt = new Map<string, number[]>();

const removeExpired = (now: number) => {
  sentAt.forEach((times, ip) => {
    const recent = times.filter((time) => now - time < WINDOW);
    if (recent.length > 0) sentAt.set(ip, recent);
    else sentAt.delete(ip);
  });
};

// Reserva um envio e devolve a função que cancela a reserva, ou null se o limite foi atingido
export const reserveMessage = (ip: string, now = Date.now()) => {
  removeExpired(now);

  const times = sentAt.get(ip) ?? [];
  if (times.length >= MAX_MESSAGES) return null;
  sentAt.set(ip, [...times, now]);

  return () => {
    const current = sentAt.get(ip) ?? [];
    const index = current.indexOf(now);
    if (index >= 0) sentAt.set(ip, current.filter((_, position) => position !== index));
  };
};
