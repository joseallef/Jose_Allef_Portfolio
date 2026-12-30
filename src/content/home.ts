// Todo o texto da home fica aqui. Edite este arquivo para atualizar o conteúdo.

export interface Project {
  title: string;
  description: string;
  cover: {
    color: string;
    desktop: string;
    mobile: string;
  };
  link: string;
  code?: string;
}

export interface Client {
  name: string;
  detail: string;
  period: string;
  description: string;
  highlights?: string[];
  stack: string[];
  current?: boolean;
  collapsed?: boolean;
}

export const profile = {
  name: 'José Allef',
  role: 'Desenvolvedor Full Stack com foco em front-end',
  summary:
    'Desenvolvo sites e sistemas com React, Next.js e TypeScript. Hoje trabalho nos portais da Assembleia Legislativa de São Paulo.',
  location: 'São Paulo, SP',
  github: 'https://github.com/joseallef',
  linkedin: 'https://www.linkedin.com/in/jose-allef-17b508170/',
  instagram: 'https://www.instagram.com/allef_96/',
};

export const mainProject = {
  title: 'Lugar Certo',
  tagline: 'Lista de compras e finanças da casa, na web e no celular',
  description:
    'Criei o Lugar Certo para organizar as compras do mercado. Você escaneia a nota fiscal e os produtos entram na lista com quantidade e preço. Também dá para ver se um produto ficou mais caro e controlar os gastos da casa.',
  stack: ['Next.js', 'React Native', 'TypeScript', 'tRPC', 'Prisma', 'PostgreSQL'],
  link: 'https://www.lugarcerto.tec.br',
  // Posição das telas: celular e, a partir de lg, computador
  screens: [
    {
      name: 'scan',
      alt: 'Tela do app lendo o QR Code de uma nota fiscal',
      position: 'left-[4%] top-20 w-[38%] sm:top-28 lg:left-0 lg:top-36 lg:w-[38%]',
    },
    {
      name: 'trend',
      alt: 'Produtos com variação de preço em relação à média',
      position: 'right-[4%] top-20 w-[38%] sm:top-28 lg:right-[5%] lg:top-36 lg:w-[38%]',
    },
    {
      name: 'hero',
      alt: 'Lista de compras do mês com progresso e previsão de gasto',
      position: 'left-[27%] top-2 w-[46%] lg:left-[25.5%] lg:top-14 lg:w-[44%]',
    },
  ],
};

export const otherProjects: Project[] = [
  {
    title: 'AssinarPDF',
    description:
      'Site gratuito para assinar PDF, sem cadastro. O arquivo não sai do aparelho de quem está assinando.',
    cover: {
      color: '#2b3442',
      desktop: '/image/projects/assinarpdf-desktop.webp',
      mobile: '/image/projects/assinarpdf-mobile.webp',
    },
    link: 'https://diario-tools.vercel.app',
    code: 'https://github.com/joseallef/diario-tools',
  },
  {
    title: 'Site de casamento',
    description:
      'Site que fiz para o meu casamento, com as informações do evento e uma lista de presentes para os convidados.',
    cover: {
      color: '#bcd8c5',
      desktop: '/image/projects/casamento-desktop.webp',
      mobile: '/image/projects/casamento-mobile.webp',
    },
    link: 'https://allef-larissa.vercel.app/',
  },
];

const clients: Client[] = [
  {
    name: 'ALESP',
    detail: 'Assembleia Legislativa do Estado de São Paulo',
    period: 'Jan 2026 - Atualmente',
    current: true,
    description: 'Trabalho na modernização dos portais de internet e intranet.',
    highlights: [
      'Criação de componentes que mostram dados das APIs da ALESP.',
      'Uso do HCL Digital Experience para gerenciar textos, imagens e arquivos.',
      'Participação na escolha das soluções técnicas.',
    ],
    stack: ['HCL DX', 'JavaScript', 'React', 'Sass', 'APIs REST'],
  },
  {
    name: 'Empresa do setor de energia',
    detail: 'Sistemas web para uso da empresa',
    period: 'Jun 2024 - Jan 2026',
    description: 'Desenvolvi sistemas web do início até a entrega.',
    highlights: [
      'Criação de funções novas e melhoria de sistemas que já existiam.',
      'Revisão de código e ajuda ao time em problemas técnicos.',
      'Referência técnica em algumas partes do projeto.',
    ],
    stack: ['HCL DX', 'JavaScript', 'Java', 'Bootstrap', 'Sass'],
  },
  {
    name: 'Portal do Servidor',
    detail: 'Secretaria de Agricultura e Abastecimento de SP',
    period: 'Ago 2023 - Jun 2024',
    description: 'Trabalhei na manutenção e em funções novas de uma parte do sistema.',
    highlights: [
      'Fui responsável por mudar o front-end para um novo ambiente sem afetar o sistema em uso.',
      'Depois, a mesma mudança foi feita no restante do portal.',
    ],
    stack: ['React', 'TypeScript', 'Material UI', 'Jest'],
  },
  {
    name: 'SIC-LGPD',
    collapsed: true,
    detail: 'Atendimento à Lei Geral de Proteção de Dados em SP',
    period: 'Jun 2022 - Ago 2023',
    description: 'Sistema em que o cidadão pede informações sobre seus dados pessoais aos órgãos públicos.',
    highlights: [
      'Trabalho no front-end e, quando preciso, no back-end.',
      'Uso de cache com Redis e criação de procedures em SQL.',
    ],
    stack: ['C#', 'Redis', 'SQL Server', 'jQuery', 'Bootstrap'],
  },
  {
    name: 'GEDAVE',
    collapsed: true,
    detail: 'Gestão de defesa animal e vegetal',
    period: 'Mai 2022 - Jun 2022',
    description: 'Criei telas e formulários que funcionam em computador e celular, em um time com mais de trinta pessoas.',
    stack: ['React', 'TypeScript', 'Material UI'],
  },
  {
    name: 'Programa de formação',
    collapsed: true,
    detail: 'Início na empresa',
    period: 'Mar 2022 - Mai 2022',
    description: 'Treinamento em tempo integral, com cursos da Alura e exercícios práticos.',
    stack: [],
  },
];

export const experience = {
  company: 'Magna Sistemas / Almaviva Solutions',
  role: 'Desenvolvedor Front-end Pleno II',
  period: 'Mar 2022 - Atualmente',
  note: 'Promovido a Pleno II em novembro de 2026.',
  clients,
};

export const skills = [
  { group: 'Front-end', items: ['React', 'Next.js', 'TypeScript', 'React Native', 'Tailwind CSS', 'Sass', 'Material UI'] },
  { group: 'Back-end', items: ['Node.js', 'tRPC', 'Prisma', 'Java (Spring Boot)', 'C#'] },
  { group: 'Dados', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Redis'] },
  { group: 'Ferramentas', items: ['Git', 'Docker', 'CI/CD', 'Jest', 'Playwright', 'HCL DX'] },
];

export const about = {
  text: 'Programo desde 2018 e trabalho na área desde 2022. Fora do trabalho, crio meus próprios projetos, como o Lugar Certo e o AssinarPDF.',
  education: [
    { title: 'Análise e Desenvolvimento de Sistemas', detail: 'UNICID, concluído em 2018' },
    { title: 'curso.dev', detail: 'Em andamento' },
    { title: 'Scrum Fundamentals', detail: 'Certificação' },
  ],
};
