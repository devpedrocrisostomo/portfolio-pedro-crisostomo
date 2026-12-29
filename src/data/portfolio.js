export const contact = {
  email: 'devpedrocrisostomo@gmail.com',
  emailHref: 'mailto:devpedrocrisostomo@gmail.com',
  whatsApp: '5585996744691',
  whatsAppHref:
    'https://wa.me/5585996744691?text=Ol%C3%A1%2C%20Pedro.%20Vi%20seu%20curr%C3%ADculo%20digital%20e%20gostaria%20de%20conversar.',
  linkedIn: 'https://www.linkedin.com/in/pedro-cris%C3%B3stomo-190191326',
  gitHub: 'https://github.com/devpedrocrisostomo',
};

export const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Tecnologias', href: '#tecnologias' },
  { label: 'Contato', href: '#contato' },
];

export const experiences = [
  {
    company: 'Parceria Consultores',
    role: 'Estagiário de Tecnologia e Inovação',
    period: '2026 – 2026',
    items: [
      'Estruturação e análise de fluxos operacionais, identificando gargalos e oportunidades de melhoria.',
      'Mapeamento de processos e identificação de atividades que poderiam ser otimizadas ou automatizadas.',
      'Uso de ferramentas low-code, Inteligência Artificial e plataformas digitais para automatizar rotinas.',
      'Desenvolvimento de soluções para reduzir tarefas manuais, desperdícios, retrabalho e atividades repetitivas.',
      'Acompanhamento da performance operacional e de indicadores para avaliar ganhos de produtividade.',
      'Organização de processos internos e registro/acompanhamento de informações em plataformas digitais.',
      'Desenvolvimento de soluções de produtividade para facilitar o trabalho da equipe.',
      'Suporte à equipe nas ferramentas e processos utilizados, contribuindo para melhoria contínua.',
    ],
  },
  {
    company: 'FollowOp Inova Simples',
    role: 'Desenvolvedor de Automações',
    period: '2025 – 2026',
    items: [
      'Desenvolvimento, configuração e sustentação de fluxos integrados a CRMs e sistemas corporativos.',
      'Criação e manutenção de integrações utilizando APIs REST, Webhooks e JSON.',
      'Configuração e otimização de Kommo CRM e Salesbot.',
      'Análise de falhas e comportamento de integrações, com testes e ajustes nos fluxos.',
      'Desenvolvimento de automações no n8n conectando sistemas, WhatsApp, pagamentos e canais digitais.',
      'Implementação de regras, condicionais, tags e automações para atendimento e vendas.',
    ],
  },
  {
    company: 'Cartório do 7º Ofício João Machado',
    role: 'Estagiário de TI',
    period: '2024 – 2025',
    items: [
      'Suporte técnico a sistemas e infraestrutura.',
      'Manutenção e acompanhamento de sistemas utilizados na operação.',
      'Apoio na automação de rotinas internas utilizando planilhas e scripts.',
      'Organização, controle, tratamento de dados e resolução de problemas tecnológicos da equipe.',
    ],
  },
  {
    company: 'Concentrix',
    role: 'Agente de Atendimento',
    period: '2023 – 2025',
    items: [
      'Atendimento e suporte em ambiente digital.',
      'Análise e resolução de problemas apresentados por usuários.',
      'Registro e acompanhamento de ocorrências, dados e relatórios.',
      'Atuação com foco em indicadores, produtividade e qualidade.',
    ],
  },
];

export const education = [
  'Análise e Desenvolvimento de Sistemas — UNIFAMETRO',
  'Data Analytics — Digital College',
  'Jornalismo — Faculdade Cearense (curso trancado)',
];

export const certifications = [
  'N8N — Hashtag Treinamentos',
  'Cibersegurança e Redes — Cisco Networking Academy',
  'Python & Java (POO) — Digital College / Santander Open Academy',
  'SQL & Banco de Dados — UNIFAMETRO / Digital College',
  'Power BI e Data Analytics — Digital College',
  'Excel Avançado — UNIFAMETRO',
];

export const differentials = [
  'Experiência prática com integração e sustentação de CRMs.',
  'Vivência na conexão entre diferentes sistemas e plataformas.',
  'Experiência com automação, análise de fluxos e Webhooks.',
  'Conhecimento de APIs e integração entre canais digitais.',
  'Experiência anterior com suporte técnico e atendimento a usuários.',
  'Facilidade para aprender novas ferramentas e sistemas.',
];

export const projects = [
  {
    title: 'CognifyRAG',
    description:
      'Plataforma com IA para upload de PDFs, busca semântica, RAG e respostas com fontes para bases de conhecimento.',
    technologies: ['React', 'FastAPI', 'LanceDB', 'RAG'],
    href: '#contato',
    accent: 'from-cyan-300 to-violet-500',
  },
  {
    title: 'Mult Private Finance',
    description:
      'Portal patrimonial em Streamlit com login demo, indicadores financeiros, relatórios e alertas de relacionamento.',
    technologies: ['Python', 'Streamlit', 'Pandas', 'Relatórios'],
    href: 'https://github.com/devpedrocrisostomo/rad-finance',
    accent: 'from-emerald-300 to-cyan-500',
  },
  {
    title: 'Site Plother',
    description:
      'Site institucional com hero visual, carousel responsivo, tratamento de imagens e layout comercial moderno.',
    technologies: ['Next.js', 'React', 'CSS', 'UX'],
    href: 'https://github.com/devpedrocrisostomo/lpplother',
    accent: 'from-sky-400 to-indigo-500',
  },
  {
    title: 'Analytics Dashboard',
    description:
      'Mini-app analítico com dados sintéticos, gráficos, exportação CSV/XLSX e visualização de métricas operacionais.',
    technologies: ['Python', 'Streamlit', 'NumPy', 'OpenPyXL'],
    href: '#contato',
    accent: 'from-lime-300 to-blue-500',
  },
  {
    title: 'HelpDesk Pro',
    description:
      'Sistema de atendimento para organizar chamados, clientes, status, suporte técnico e fluxos internos com visão operacional clara.',
    technologies: ['Java 21', 'Jakarta EE', 'PostgreSQL', 'Suporte'],
    href: 'https://github.com/devpedrocrisostomo/helpdesk-pro',
    accent: 'from-cyan-400 to-blue-500',
  },
  {
    title: 'SocialFlow',
    description:
      'Sistema de gestão para assistência social, com famílias, atendimentos, visitas, encaminhamentos e relatórios em PDF.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Prisma'],
    href: 'https://github.com/devpedrocrisostomo/socialflow',
    accent: 'from-violet-400 to-cyan-400',
  },
  {
    title: 'JurisFlow',
    description:
      'Sistema para escritórios de advocacia, com processos, clientes, prazos, audiências, financeiro e CRM.',
    technologies: ['Node.js', 'PostgreSQL', 'Prisma', 'REST APIs'],
    href: 'https://github.com/devpedrocrisostomo/jurisflow',
    accent: 'from-blue-400 to-emerald-300',
  },
  {
    title: 'Plataforma de Vídeos Motion',
    description:
      'Ferramenta para geração e renderização de vídeos dinâmicos com templates, automações e interface web.',
    technologies: ['Next.js', 'Remotion', 'IA', 'SaaS'],
    href: 'https://github.com/devpedrocrisostomo/motion-video-renderer-MVP',
    accent: 'from-fuchsia-400 to-sky-400',
  },
];

export const technologies = [
  {
    title: 'Sistemas e CRM',
    description: 'Implantação, sustentação e melhoria de sistemas usados por áreas de negócio.',
    skills: ['Followop', 'Kommo CRM', 'Salesbot', 'CRM', 'SaaS', 'Suporte técnico'],
    accent: 'from-cyan-300 to-blue-500',
  },
  {
    title: 'APIs e integrações',
    description: 'Análise, teste e implementação de integrações entre sistemas corporativos.',
    skills: ['REST APIs', 'Webhooks', 'JSON', 'Postman', 'Insomnia', 'Sistemas corporativos'],
    accent: 'from-emerald-300 to-cyan-500',
  },
  {
    title: 'Banco de dados e logs',
    description: 'Leitura de dados, investigação de falhas e acompanhamento técnico por evidências.',
    skills: ['SQL', 'PostgreSQL', 'Power BI', 'Excel', 'Consultas', 'Relatórios'],
    accent: 'from-violet-400 to-fuchsia-500',
  },
  {
    title: 'Desenvolvimento web',
    description: 'Construção de aplicações e interfaces para produtos digitais em produção.',
    skills: ['Python', 'JavaScript', 'React', 'WordPress', 'Elementor', 'Scripts'],
    accent: 'from-lime-300 to-sky-500',
  },
  {
    title: 'Automações e operação',
    description: 'Fluxos para reduzir trabalho manual, padronizar rotinas e conectar áreas.',
    skills: ['n8n', 'Integrações', 'WhatsApp', 'Pagamentos', 'CSV/XLSX', 'Sustentação'],
    accent: 'from-amber-300 to-cyan-500',
  },
  {
    title: 'Produto e comunicação',
    description: 'Tradução de necessidades do negócio em entregas técnicas claras e utilizáveis.',
    skills: ['Notion', 'Trello', 'Comunicação', 'Usuários', 'Indicadores', 'Resolução de problemas'],
    accent: 'from-slate-300 to-sky-500',
  },
];
