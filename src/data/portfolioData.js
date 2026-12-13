export const profile = {
  name: "Diego Neres Miotta",
  location: "Arapongas, Paraná, Brasil",
  email: "miottadiego@gmail.com",
  github: "https://github.com/DiegoNeres99",
  linkedin: "https://www.linkedin.com/in/diego-neres-miotta-285906184/",
  whatsapp: "https://wa.me/5543984098118",
  resume: `${import.meta.env.BASE_URL}curriculo-diego-neres-miotta.pdf`,
};

export const projects = [
  {
    id: "fishrank",
    category: "Sistemas",
    kind: "Plataforma web",
    name: "FishRank",
    description: "Gestão de campeonatos de pescaria, com cadastro de participantes, premiações, operações financeiras e pagamentos.",
    technologies: ["NestJS", "React", "Supabase", "Docker", "TypeScript", "Asaas"],
    url: "https://www.fishrankapp.com.br/",
    linkLabel: "Acessar projeto",
  },
  {
    id: "pilates",
    category: "Sistemas",
    kind: "SaaS · Em desenvolvimento",
    name: "Gestão de estúdios de Pilates",
    description: "Plataforma multiestúdio com gestão de clientes, agendamentos, mensalidades e painéis financeiros.",
    technologies: ["NestJS", "React", "TypeScript", "PostgreSQL", "Prisma", "APIs REST"],
  },
  {
    id: "listapro",
    category: "Sistemas",
    kind: "SaaS comercial",
    name: "ListaPro",
    description: "Gestão de fornecedores, comparação de preços, listas personalizadas, precificação e operações financeiras.",
    technologies: ["NestJS", "React", "TypeScript", "MySQL"],
  },
  {
    id: "docker",
    category: "Publicações",
    kind: "E-book técnico",
    name: "Docker: do Zero ao Deploy",
    description: "Guia prático que escrevi sobre containerização, gerenciamento de containers e publicação de aplicações em produção.",
    technologies: ["Docker", "Containers", "Deploy"],
    url: "https://go.hotmart.com/S106737209C?dp=1",
    linkLabel: "Ver e-book na Hotmart",
  },
];

export const websites = [
  { name: "Desiree Honório", url: "https://www.desireehonorio.com.br/" },
  { name: "Silmara Almeida Terapia", url: "https://silmaraalmeidaterapia.com.br/" },
  { name: "Gisa Saúde Capilar" },
];

export const experience = [
  {
    period: "Fev. 2026 – atual",
    company: "Applicativa Technologies",
    role: "Desenvolvedor Full Stack",
    details: [
      "Desenvolvimento de plataformas SaaS, aplicações web e mobile e APIs REST com NestJS, React, React Native e TypeScript.",
      "Integrações com Asaas e MercadoPhone, gestão de assinaturas, pagamentos, webhooks, emissão de notas fiscais e contas a receber.",
      "Modelagem de dados com PostgreSQL, Supabase e Neon, além de CI/CD, monitoramento, análise de logs e estratégias de backup.",
    ],
  },
  {
    period: "Set. 2026 – atual",
    company: "Cenaic Polo Unifil Arapongas",
    role: "Professor de Informática",
    details: [
      "Aulas práticas de informática para crianças e adolescentes, com atividades adaptadas por faixa etária.",
      "Ensino de segurança digital, Microsoft Office, robótica educacional e montagem e manutenção de computadores.",
    ],
  },
  {
    period: "2023 – atual",
    company: "Projetos independentes",
    role: "Desenvolvedor Full Stack",
    details: [
      "Planejamento, desenvolvimento, testes e publicação de aplicações web, sistemas de gestão, plataformas SaaS e sites profissionais.",
      "Implementação de APIs REST, autenticação, controle de acesso, integrações externas e regras de negócio.",
    ],
  },
  {
    period: "Fev. 2018 – jan. 2026",
    company: "Pennacchi e Cia. Ltda.",
    role: "Vendedor Interno",
    details: [
      "Atendimento, negociação, acompanhamento de pedidos e suporte pós-venda.",
      "Emissão de NF-e, conferência de acertos e apoio às rotinas financeiras.",
    ],
  },
];

export const education = [
  {
    title: "Análise e Desenvolvimento de Sistemas",
    type: "Graduação",
    period: "Concluída em jul. 2026",
  },
  {
    title: "Engenharia DevOps",
    type: "Pós-graduação",
    period: "Em andamento · previsão de jan. 2027",
  },
  {
    title: "Segurança e Proteção de Dados na Nuvem",
    type: "Pós-graduação",
    period: "Em andamento · previsão de jul. 2027",
  },
];

export const courses = [
  {
    title: "NestJS, APIs REST, Prisma, autenticação JWT e testes automatizados",
    url: "https://drive.google.com/file/d/14rT0gmk9np-WjLWwQHpICWXICDJ6ziuS/view?usp=sharing",
  },
  {
    title: "PHP do Zero com MySQL",
    url: "https://drive.google.com/file/d/1KyL-AX6VXWrH2ofzIhW-tT8BwQCQM_LI/view?usp=sharing",
  },
  {
    title: "Laravel 11 e 12: do básico ao avançado",
    url: "https://drive.google.com/file/d/11-n8In4AGgIVgie4EhCorYNZa-WWMych/view?usp=sharing",
  },
];
