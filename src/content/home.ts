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
  // Mostra as peças com "?" acima do nome
  secret?: boolean;
}

export const profile = {
  name: 'José Allef',
  role: 'Desenvolvedor Full Stack com foco em front-end',
  summary:
    'Desenvolvo sites, portais e aplicações web com React, Next.js, TypeScript e HCL Digital Experience.',
  location: 'São Paulo, SP',
  github: 'https://github.com/joseallef',
  linkedin: 'https://www.linkedin.com/in/jose-allef-17b508170/',
};

export type SocialName = 'GitHub' | 'LinkedIn';

export const socialLinks: { name: SocialName; detail: string; url: string }[] = [
  { name: 'GitHub', detail: 'Meus códigos', url: profile.github },
  { name: 'LinkedIn', detail: 'Perfil profissional', url: profile.linkedin },
];

export const mainProject = {
  title: 'Lugar Certo',
  tagline: 'Lista de compras e finanças da casa, na web e no celular',
  description:
    'Criei o Lugar Certo para facilitar as compras do mercado. É só escanear a nota fiscal, e os produtos entram na lista com quantidade e preço. Você também vê o que ficou mais caro e acompanha os gastos da casa.',
  stack: ['Next.js', 'React Native', 'TypeScript', 'tRPC', 'Prisma', 'PostgreSQL'],
  link: 'https://www.lugarcerto.tec.br',
  // Posição das telas: celular e, a partir de lg, computador
  screens: [
    {
      name: 'scan',
      alt: 'Tela do app lendo o QR Code de uma nota fiscal',
      position: 'left-[4%] top-20 w-[38%] sm:top-28 lg:left-0 lg:top-36 lg:w-[38%] lg:group-hover:-translate-x-2',
    },
    {
      name: 'trend',
      alt: 'Produtos com variação de preço em relação à média',
      position: 'right-[4%] top-20 w-[38%] sm:top-28 lg:right-[5%] lg:top-36 lg:w-[38%] lg:group-hover:translate-x-2',
    },
    {
      name: 'hero',
      alt: 'Lista de compras do mês com progresso e previsão de gasto',
      position: 'left-[27%] top-2 w-[46%] lg:left-[25.5%] lg:top-14 lg:w-[44%] lg:group-hover:-translate-y-2',
    },
  ],
};

export const otherProjects: Project[] = [
  {
    title: 'AssinarPDF',
    description:
      'Site gratuito para assinar PDF, sem cadastro. O arquivo não sai do seu aparelho.',
    cover: {
      color: '#2b3442',
      desktop: '/image/projects/assinarpdf-desktop.webp',
      mobile: '/image/projects/assinarpdf-mobile.webp',
    },
    link: 'https://assinarpdf.lugarcerto.tec.br',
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
    name: 'Projeto atual',
    detail: 'Por enquanto, é segredo',
    period: 'Abr 2026 – Atualmente',
    current: true,
    secret: true,
    description: 'Este capítulo ainda está sendo escrito. Quando der para contar, ele aparece aqui.',
    stack: [],
  },
  {
    name: 'ALESP',
    detail: 'Assembleia Legislativa do Estado de São Paulo',
    period: 'Jan 2026 – Abr 2026',
    description:
      'Participei da modernização dos portais de intranet e internet, da concepção das aplicações até a implementação.',
    highlights: [
      'Criação de componentes customizáveis para os portais, conectados aos sistemas feitos pelas equipes da ALESP.',
      'Criação de funcionalidades ligadas ao gerenciamento de conteúdo e de arquivos do HCL Digital Experience.',
      'Participação na análise de demandas e na definição das soluções técnicas.',
    ],
    stack: ['HCL DX', 'Script Application', 'JavaScript', 'React', 'jQuery', 'Bootstrap', 'Sass', 'APIs REST', 'GitLab'],
  },
  {
    name: 'Empresa do setor de energia',
    detail: 'Aplicações web em HCL Digital Experience',
    period: 'Jun 2024 – Jan 2026',
    description:
      'Fiz parte da equipe que criou aplicações web completas do zero, da definição da arquitetura à entrega em produção.',
    highlights: [
      'Participação em reuniões técnicas e nas decisões sobre os projetos.',
      'Ajuda ao time em problemas técnicos e na revisão de código, sendo referência em alguns assuntos.',
    ],
    stack: ['HCL DX', 'Script Application', 'JavaScript', 'jQuery', 'Java', 'Bootstrap', 'Sass', 'Git Flow'],
  },
  {
    name: 'Portal do Servidor',
    detail: 'Secretaria de Agricultura e Abastecimento de SP',
    period: 'Ago 2023 – Jun 2024',
    description:
      'No time do portal, fui responsável por um dos módulos: o sistema de frotas, que atende servidores públicos do estado. Cuidei da manutenção e de novas funcionalidades.',
    highlights: [
      'Responsável pela migração do front-end para um novo ambiente, sem afetar a versão que estava no ar. Depois, a mudança foi levada aos demais módulos do portal.',
      'Melhorias para atender a novas necessidades, incluindo atualizações do Diário Oficial do Estado de São Paulo.',
    ],
    stack: ['React', 'TypeScript', 'Material UI', 'Yup', 'Jest', 'Git Flow', 'GitLab'],
  },
  {
    name: 'GEDAVE',
    collapsed: true,
    detail: 'Nova versão do sistema de defesa animal e vegetal',
    period: 'Abr 2023 – Ago 2023',
    description: 'Voltei ao time para trabalhar na nova versão do sistema, iniciada do zero e com outra arquitetura.',
    stack: [],
  },
  {
    name: 'SIC-LGPD',
    collapsed: true,
    detail: 'Projeto ligado à Lei Geral de Proteção de Dados em SP',
    period: 'Jun 2022 – Abr 2023',
    description:
      'Atuei no desenvolvimento de um sistema pensado para o cidadão pedir informações sobre seus dados pessoais aos órgãos públicos.',
    highlights: [
      'Desenvolvimento do front-end e, quando preciso, também do back-end.',
      'Uso de Redis para guardar dados temporários.',
      'Criação de scripts em SQL para agilizar os testes.',
    ],
    stack: ['C#', 'Redis', 'SQL Server', 'jQuery', 'Bootstrap'],
  },
  {
    name: 'GEDAVE',
    collapsed: true,
    detail: 'Gestão de defesa animal e vegetal',
    period: 'Mai 2022 – Jun 2022',
    description: 'Atuei no front-end em um projeto com mais de trinta pessoas, entre front-end, back-end e QA.',
    highlights: [
      'Criação de telas responsivas e validação de formulários, seguindo os padrões do projeto.',
      'Definição dos dados usados em cada tela, com valores simulados quando o back-end ainda não estava pronto.',
      'Contribuição na documentação do projeto.',
    ],
    stack: ['React', 'TypeScript', 'Material UI', 'Bootstrap', 'Sass', 'Yup'],
  },
  {
    name: 'Programa de formação',
    collapsed: true,
    detail: 'Início na empresa',
    period: 'Mar 2022 – Mai 2022',
    description: 'Período de dedicação total ao treinamento nas principais tecnologias.',
    highlights: [
      'Formações em escolas de tecnologia, como a Alura, e estudo da documentação de cada ferramenta, seguindo um cronograma.',
      'Desafios práticos com todas as tecnologias estudadas.',
    ],
    stack: [],
  },
];

export const experience = {
  company: 'Magna Sistemas / Almaviva Solutions',
  role: 'Desenvolvedor Front-end Pleno II',
  period: 'Mar 2022 – Atualmente',
  clients,
};

export const skills = [
  { group: 'Front-end', items: ['React', 'Next.js', 'TypeScript', 'React Native', 'Tailwind CSS', 'Sass', 'Material UI'] },
  { group: 'Back-end', items: ['Node.js', 'tRPC', 'Prisma', 'Java (Spring Boot)', 'C#'] },
  { group: 'Dados', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Redis'] },
  { group: 'Ferramentas', items: ['Git', 'Docker', 'CI/CD', 'Jest', 'Playwright', 'HCL DX'] },
];

export const about = {
  intro:
    'Programo desde 2016 e trabalho na área desde 2022. Fora do trabalho, crio meus próprios projetos, como o Lugar Certo e o AssinarPDF.',
  // Um parágrafo por fase, na ordem em que aconteceu
  story: [
    'Comecei a programar logo nos primeiros meses da faculdade de Análise e Desenvolvimento de Sistemas, enquanto trabalhava com telemarketing. Me formei em 2018, com algum conhecimento, mas ainda com muito a aprender.',
    'A primeira vaga na área levou mais de três anos para chegar. Enquanto isso, trabalhei como técnico e instalador em uma empresa de telecomunicações e continuei estudando. Nesse período, criei um sistema para um estacionamento. Ele cadastrava os clientes e seus veículos, gerava os contratos e emitia os boletos, e foi usado no dia a dia por cerca de dois anos.',
    'Em 2022, entrei por um programa de formação na Magna Sistemas, hoje Almaviva Solutions. Desde então, já participei de projetos do setor público de São Paulo, como os da Secretaria de Agricultura e Abastecimento (SAA) e da Assembleia Legislativa (ALESP), e também do setor de energia. Hoje, trabalho com portais em HCL Digital Experience, de componentes customizáveis em HTML, CSS e JavaScript a aplicações completas em React.',
    'Nos meus projetos pessoais, uso inteligência artificial do começo ao fim, mas não terceirizo o pensamento. Antes de escrever código, defino os padrões, a arquitetura, a direção visual e a estrutura dos componentes. Durante o desenvolvimento, questiono as soluções propostas e refino cada etapa até o resultado ficar consistente. Também implemento verificações automatizadas (quality gates e guardrails) para identificar e impedir erros antes que cheguem à produção. Assim, aproveito a velocidade da IA sem abrir mão do controle técnico e da qualidade da entrega.',
  ],
  education: [
    { title: 'Análise e Desenvolvimento de Sistemas', detail: 'UNICID, concluído em 2018' },
    { title: 'curso.dev', detail: 'Em andamento' },
    { title: 'Scrum Fundamentals', detail: 'Certificação' },
  ],
};
