import { POST } from './route';

const valid = { name: 'Ana', email: 'ana@exemplo.com', message: 'Oi, tudo bem?' };
const fetchMock = jest.fn();
let lastIp = 0;

const send = (body: unknown, { ip = `10.0.0.${++lastIp}`, type = 'application/json' } = {}) =>
  POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': type, 'x-forwarded-for': ip },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    })
  );

const getSentParams = () => JSON.parse(fetchMock.mock.calls[0][1].body).template_params;

beforeEach(() => {
  fetchMock.mockReset().mockImplementation(async () => new Response('OK'));
  global.fetch = fetchMock;
  jest.spyOn(console, 'error').mockImplementation(() => undefined);
  Object.assign(process.env, {
    EMAILJS_SERVICE_ID: 'servico',
    EMAILJS_TEMPLATE_ID: 'modelo',
    EMAILJS_PUBLIC_KEY: 'publica',
    EMAILJS_PRIVATE_KEY: 'privada',
  });
});

describe('POST /api/contact', () => {
  it('envia a mensagem inteira, mesmo com o sinal de menor', async () => {
    const message = 'se x < 10, me ligue\nobrigado <3 até logo';
    expect((await send({ ...valid, message })).status).toBe(200);
    expect(getSentParams().message).toBe(message);
  });

  it('tira quebras de linha do nome', async () => {
    await send({ ...valid, name: 'Ana\r\nBcc: outra@exemplo.com' });
    expect(getSentParams().name).toBe('Ana Bcc: outra@exemplo.com');
  });

  it.each(['{', 'null', '[]', '', { ...valid, name: '   ' }, { ...valid, email: ['a'] }])(
    'recusa dados inválidos: %j',
    async (body) => {
      expect((await send(body)).status).toBe(400);
      expect(fetchMock).not.toHaveBeenCalled();
    }
  );

  it('recusa o que não é JSON', async () => {
    expect((await send(valid, { type: 'text/plain' })).status).toBe(415);
  });

  it('não envia quando o campo escondido vem preenchido', async () => {
    expect((await send({ ...valid, website: 'http://spam' })).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('libera três mensagens por hora', async () => {
    const statuses = [];
    for (let count = 0; count < 4; count += 1) statuses.push((await send(valid, { ip: '1.1.1.1' })).status);
    expect(statuses).toEqual([200, 200, 200, 429]);
  });

  it('não conta no limite os envios que falharam', async () => {
    fetchMock.mockImplementation(async () => new Response('fora do ar', { status: 503 }));
    for (let count = 0; count < 4; count += 1) expect((await send(valid, { ip: '2.2.2.2' })).status).toBe(500);

    fetchMock.mockImplementation(async () => new Response('OK'));
    expect((await send(valid, { ip: '2.2.2.2' })).status).toBe(200);
  });
});
