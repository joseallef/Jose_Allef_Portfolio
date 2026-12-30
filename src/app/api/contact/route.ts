import { ContactFormData, validate } from '@components/screens/Contact/ContactForm/validate';
import { NextResponse } from 'next/server';
import { reserveMessage } from './rateLimit';

const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';
const TIMEOUT = 10_000;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const success = () => NextResponse.json({ message: 'E-mail enviado com sucesso!' });

const toText = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

const readBody = async (request: Request): Promise<Record<string, unknown> | null> => {
  try {
    const body: unknown = await request.json();
    return body && typeof body === 'object' ? { ...body } : null;
  } catch {
    return null;
  }
};

const getEmailConfig = () => {
  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY } = process.env;
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_PRIVATE_KEY) return null;

  return {
    service_id: EMAILJS_SERVICE_ID,
    template_id: EMAILJS_TEMPLATE_ID,
    user_id: EMAILJS_PUBLIC_KEY,
    accessToken: EMAILJS_PRIVATE_KEY,
  };
};

// O texto vai como foi escrito. No template do EmailJS, use {{message}}, que já escapa o HTML
const sendEmail = async (
  config: NonNullable<ReturnType<typeof getEmailConfig>>,
  { name, email, message }: ContactFormData
) => {
  const response = await fetch(EMAILJS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...config,
      template_params: { name, from_name: name, email, reply_to: email, message },
    }),
    signal: AbortSignal.timeout(TIMEOUT),
  });

  if (!response.ok) throw new Error(`EmailJS respondeu ${response.status}: ${await response.text()}`);
};

export async function POST(request: Request) {
  // Exigir JSON impede que formulários de outros sites enviem mensagens por aqui
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return fail('Formato não aceito.', 415);
  }

  const body = await readBody(request);
  if (!body) return fail('Dados inválidos.', 400);

  // Campo escondido no formulário: só robôs preenchem. Responde sucesso para não avisar o robô
  if (toText(body.website)) return success();

  const data: ContactFormData = {
    name: toText(body.name).replace(/\s+/g, ' '),
    email: toText(body.email),
    message: toText(body.message),
  };
  const [firstError] = Object.values(validate(data));
  if (firstError) return fail(firstError, 400);

  const config = getEmailConfig();
  if (!config) {
    console.error('Variáveis de ambiente do EmailJS incompletas.');
    return fail('Erro interno de configuração do servidor.', 500);
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const cancelReservation = reserveMessage(ip);
  if (!cancelReservation) {
    return fail('Muitas mensagens enviadas. Aguarde uma hora antes de enviar de novo.', 429);
  }

  try {
    await sendEmail(config, data);
    return success();
  } catch (error) {
    // Falha no envio não conta no limite da pessoa
    cancelReservation();
    console.error('Erro ao enviar mensagem de contato:', error);
    return fail('Falha interna ao processar sua solicitação.', 500);
  }
}
