import { validate } from './validate';

const valid = { name: 'Ana', email: 'ana@exemplo.com', message: 'Oi, tudo bem?' };

describe('validate', () => {
  it('aceita dados corretos', () => {
    expect(validate(valid)).toEqual({});
  });

  it('recusa campos só com espaços', () => {
    expect(Object.keys(validate({ name: '   ', email: ' ', message: '    ' }))).toEqual(['name', 'email', 'message']);
  });

  it('recusa e-mail incompleto e textos longos demais', () => {
    expect(validate({ ...valid, email: 'ana@exemplo' }).email).toBeDefined();
    expect(validate({ ...valid, name: 'a'.repeat(101) }).name).toBeDefined();
    expect(validate({ ...valid, message: 'a'.repeat(5001) }).message).toBeDefined();
  });
});
