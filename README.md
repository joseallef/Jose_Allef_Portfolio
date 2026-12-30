# Portfólio de José Allef

Site com meus projetos, minha experiência e meus repositórios públicos, feito para qualquer pessoa entender, mesmo sem conhecer programação ou o GitHub.

**No ar:** https://jose-allef.vercel.app

## Tecnologias

- [Next.js](https://nextjs.org/), [React](https://react.dev/) e [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [GraphQL](https://graphql.org/) com o [DatoCMS](https://www.datocms.com/), para os projetos de estudo
- [EmailJS](https://www.emailjs.com/), para o formulário de contato
- [Vercel](https://vercel.com/), para a hospedagem

## Rodar no computador

Você precisa do Node.js 24.

```bash
git clone https://github.com/joseallef/Jose_Allef_Portfolio
cd Jose_Allef_Portfolio
npm install
cp .env.example .env.local
npm run dev
```

O site abre em http://localhost:3000. Ele funciona sem preencher o `.env.local`, mas os projetos de estudo não aparecem e o formulário de contato não envia mensagens.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site para desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run lint` | Verifica o padrão do código |
| `npm run typecheck` | Verifica os tipos |
| `npm test` | Roda os testes |

Os textos da página inicial ficam em `src/content/home.ts`.

## Licença

MIT
