/**
 * ============================================================================
 *  TODO O CONTEUDO DO SITE MORA AQUI.
 *  Nenhum texto esta escrito dentro dos componentes — voce mexe so neste
 *  arquivo e o site inteiro se atualiza.
 * ============================================================================
 */

export type Link = {
  label: string
  href: string
}

export type Project = {
  /** Identificador unico, usado como key do React. */
  id: string
  title: string
  /** Uma linha curta. Aparece grande, em italico, abaixo do titulo. */
  tagline: string
  /** 2-4 frases. O que e, que problema resolve, o que voce aprendeu. */
  description: string
  /** Tecnologias usadas. Aparecem como etiquetas. */
  tech: string[]
  /** Ano ou periodo. Ex: '2025' ou '2024 — 2025'. */
  year: string
  /** Tipo do projeto. Ex: 'Profissional', 'Pessoal', 'Freelance'. */
  kind: string
  /** Lista vazia = nenhum link (projeto interno/privado). */
  links: Link[]
  /**
   * Dois tons hex que geram a "capa" abstrata do projeto (sem precisar de
   * imagem). Se depois voce tiver screenshot, veja o README para trocar.
   */
  swatch: [string, string]
  /** Marque true nos 1-2 projetos que voce mais quer que o recrutador veja. */
  featured?: boolean
}

export type TimelineEntry = {
  id: string
  period: string
  title: string
  org: string
  description: string
  /** Etiqueta lateral. Ex: 'Trabalho', 'Formação', 'Serviço militar'. */
  kind: string
  /** true = ainda em andamento (ganha um marcador pulsante). */
  current?: boolean
}

export type StackGroup = {
  label: string
  items: string[]
}

export type Certification = {
  title: string
  issuer: string
}

/* -------------------------------------------------------------------------- */
/*  IDENTIDADE                                                                */
/* -------------------------------------------------------------------------- */

export const site = {
  /** Nome completo. Aparece no menu, no rodape e nas iniciais da marca. */
  name: 'Pedro Henrique Oliveira',
  /** Como o nome quebra no hero. Duas linhas funcionam melhor que tres. */
  nameLines: ['Pedro', 'Henrique'],
  role: 'Desenvolvedor Front-End',
  /** A parte entre *asteriscos* sai em italico serifado, destacada. */
  headline:
    'Do apoio logístico em operação de enchente ao front-end de sistemas de saúde: *aprendi a entregar sob pressão* antes de aprender a programar.',
  location: 'São Paulo, Brasil',
  /** Badge no topo. Coloque available: false para escondê-lo. */
  available: true,
  availabilityLabel: 'Aberto a oportunidades',
  email: 'opedro485@gmail.com',
  /** Usado no contador "codando desde" do hero. Ajuste se for outro ano. */
  codingSince: 2025,
}

/* -------------------------------------------------------------------------- */
/*  SOBRE                                                                     */
/* -------------------------------------------------------------------------- */

export const about = {
  /** Cada string vira um paragrafo. */
  paragraphs: [
    'Sou desenvolvedor front-end e estudante de Análise e Desenvolvimento de Sistemas na FIAP. Hoje trabalho na Lynx Medical construindo e mantendo interfaces para o setor de saúde — onde uma tela lenta ou confusa custa tempo de quem está atendendo paciente.',
    'Antes de escrever código, servi um ano no Exército Brasileiro. Estive na Operação Páscoa, no Rio Grande do Sul, dando apoio logístico às vítimas das enchentes. Foi lá que aprendi a trabalhar com prazo curto, informação incompleta e consequência real — e é exatamente isso que eu trago para um time de desenvolvimento.',
    'Meu foco é front-end com React e Angular, mas construo ponta a ponta: os projetos abaixo têm API em Spring Boot ou Node, banco PostgreSQL e deploy em nuvem. Gosto de terminar o que começo e de entender o sistema inteiro, não só a minha camada.',
  ],
  /** Numeros de destaque. Mantenha 3 — o layout foi desenhado para isso. */
  stats: [
    { value: '5', label: 'projetos construídos' },
    { value: '2027', label: 'formatura na FIAP' },
    { value: '5', label: 'certificações' },
  ],
  /** Coluna lateral, em monoespaçada. */
  facts: [
    ['Formação', 'Análise e Desenv. de Sistemas — FIAP'],
    ['Atualmente', 'Estagiário front-end na Lynx Medical'],
    ['Foco', 'React · Angular · Spring Boot'],
    ['Idiomas', 'Português (nativo) · Inglês (intermediário) · Espanhol (básico)'],
  ] as [string, string][],
}

/* -------------------------------------------------------------------------- */
/*  STACK                                                                     */
/* -------------------------------------------------------------------------- */

/** Fita rolante no topo da seção. Curto e visual. */
export const marquee = [
  'React',
  'Angular',
  'Spring Boot',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Docker',
  'Supabase',
  'Tailwind CSS',
  'Figma',
]

export const stack: StackGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'Angular', 'TypeScript', 'HTML & CSS', 'Tailwind CSS', 'WordPress / Elementor'],
  },
  {
    label: 'Backend',
    items: ['Java · Spring Boot', 'Node.js / Express', 'PHP', 'APIs REST', 'JWT'],
  },
  {
    label: 'Dados',
    items: ['PostgreSQL', 'MySQL', 'SQL', 'Supabase'],
  },
  {
    label: 'Cloud & Ferramentas',
    items: ['Azure', 'Google Cloud', 'Oracle Cloud', 'Docker', 'Git & GitHub', 'Figma'],
  },
]

/* -------------------------------------------------------------------------- */
/*  PROJETOS                                                                  */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    id: 'pdv-tablet',
    title: 'PDV para Tablet',
    tagline: 'Um caixa inteiro rodando em tablet, no meio de um congresso médico',
    description:
      'Sistema de ponto de venda construído na Lynx Medical para uso em congresso médico. Cadastro de clientes, carrinho, pagamento via maquininha Stone por Bluetooth, histórico de vendas e controle de estoque em tempo real. O desafio foi projetar para toque e para um ambiente onde a fila não pode parar — a interface precisava ser óbvia para quem nunca tinha visto o sistema.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Bluetooth / Stone'],
    year: '2025',
    kind: 'Profissional · Lynx Medical',
    links: [],
    swatch: ['#B8894E', '#2A1B0C'],
    featured: true,
  },
  {
    id: 'album-brasileirao',
    title: 'Álbum do Brasileirão',
    tagline: 'Álbum de figurinhas da Série A, com abertura de pacote e mercado de trocas',
    description:
      'Aplicação inspirada no Pokémon TCG e nos álbuns de Copa, com 500 figurinhas (20 times × 25 jogadores). Tem abertura de pacotes animada, sistema de raridades (Common, Rare, Epic, Legendary), moedas virtuais, mercado de trocas entre usuários e ranking de colecionadores. O projeto onde mais mexi com animação de verdade e com regras de economia interna que não podem ser burladas pelo cliente.',
    tech: ['Spring Boot', 'React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'PostgreSQL', 'JWT'],
    year: '2025',
    kind: 'Pessoal',
    links: [{ label: 'GitHub', href: 'https://github.com/pedrinzz10' }],
    swatch: ['#5E9C74', '#12301F'],
    featured: true,
  },
  {
    id: 'portal-noticias',
    title: 'Portal de Notícias',
    tagline: 'De página de Instagram a portal de notícias completo',
    description:
      'Portal público de leitura no estilo G1 com painel administrativo para criar, publicar e agendar posts. Integra a NewsAPI para captação, a Claude API para gerar resumos automáticos e a Meta Graph API para publicar direto no Instagram. Meu primeiro contato sério com integração de várias APIs de terceiros num fluxo só — e com o que fazer quando uma delas falha.',
    tech: ['Spring Boot', 'React', 'Vite', 'PostgreSQL', 'NewsAPI', 'Claude API', 'Meta Graph API'],
    year: '2025',
    kind: 'Freelance',
    links: [{ label: 'GitHub', href: 'https://github.com/pedrinzz10' }],
    swatch: ['#8FA6C9', '#101C35'],
  },
  {
    id: 'gestao-servicos',
    title: 'Gestão de Serviços',
    tagline: 'O sistema que tira um técnico autônomo do caderno e do WhatsApp',
    description:
      'MVP completo para um negócio solo de manutenção e instalação de bebedouros e ar-condicionado. Três frentes: portal de agendamento para o cliente, dashboard do técnico e painel administrativo. Projeto escopado em 110 horas — exercício de dizer não ao supérfluo e entregar o que resolve o problema primeiro.',
    tech: ['Spring Boot', 'React', 'Vite', 'PostgreSQL', 'Supabase', 'Oracle Cloud'],
    year: '2025',
    kind: 'Freelance',
    links: [{ label: 'GitHub', href: 'https://github.com/pedrinzz10' }],
    swatch: ['#D6C6A0', '#3A2A18'],
  },
  {
    id: 'programming-professor',
    title: 'Programming Professor',
    tagline: 'Uma skill que transforma geração de código em aula',
    description:
      'Skill pedagógica para o Claude baseada em metodologias de ensino de Harvard e do MIT — Taxonomia de Bloom, Scaffolding, Método Socrático e Deliberate Practice. Em vez de só cuspir código, ela entrega a solução completa e explica o conceito-chave por trás. Construí porque copiar código pronto não ensina nada.',
    tech: ['Python', 'Prompt Engineering', 'YAML'],
    year: '2025',
    kind: 'Pessoal · Open source',
    links: [
      { label: 'GitHub', href: 'https://github.com/pedrinzz10/programmin-professor-skill' },
    ],
    swatch: ['#9E7440', '#1A2338'],
  },
]

/* -------------------------------------------------------------------------- */
/*  TRAJETORIA                                                                */
/* -------------------------------------------------------------------------- */

export const timeline: TimelineEntry[] = [
  {
    id: 'lynx',
    period: 'mai/2025 — presente',
    title: 'Estágio em Desenvolvimento Front-End',
    org: 'Lynx Medical',
    kind: 'Trabalho',
    description:
      'Desenvolvimento e manutenção de interfaces web para o setor de saúde com HTML, CSS, WordPress e Elementor. Trabalho de otimização de performance, responsividade e experiência de uso, além de participação em integrações entre sistemas e análise de métricas.',
    current: true,
  },
  {
    id: 'fiap',
    period: '2025 — 2027',
    title: 'Análise e Desenvolvimento de Sistemas',
    org: 'FIAP',
    kind: 'Formação',
    description:
      'Graduação com foco em desenvolvimento de software, banco de dados e metodologias ágeis. Projetos entregues em formato de challenge, com cliente e prazo reais.',
    current: true,
  },
  {
    id: 'exercito',
    period: 'jan/2024 — jan/2025',
    title: 'Soldado EV',
    org: 'Exército Brasileiro',
    kind: 'Serviço militar',
    description:
      'Logística e suprimentos em operações de grande escala, com suporte técnico a equipamentos e softwares sob pressão. Atuei na Operação Páscoa de 2024, no Rio Grande do Sul, prestando apoio logístico às vítimas das enchentes.',
  },
]

/** Aparecem numa grade compacta no fim da seção Trajetória. */
export const certifications: Certification[] = [
  { title: 'Google Cloud Computing Foundations', issuer: 'Google' },
  { title: 'Computer Hardware Basics', issuer: 'Cisco' },
  { title: 'Formação Figma', issuer: 'Alura' },
  { title: 'Gestão Financeira de Empresas', issuer: 'FIAP' },
  { title: 'Formação Social e Sustentabilidade', issuer: 'FIAP' },
]

/* -------------------------------------------------------------------------- */
/*  CONTATO                                                                   */
/* -------------------------------------------------------------------------- */

export const socials: Link[] = [
  { label: 'GitHub', href: 'https://github.com/pedrinzz10' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/pedro-henrique-oliveira-484336261' },
  { label: 'E-mail', href: 'mailto:opedro485@gmail.com' },
]

export const contact = {
  title: 'Vamos construir algo',
  titleAccent: 'juntos?',
  blurb:
    'Estou aberto a oportunidades como desenvolvedor front-end ou fullstack. Se você tem uma vaga, um projeto ou só quer trocar ideia sobre código — a caixa de entrada está aberta.',
  ctaLabel: 'Me manda um e-mail',
}

/* -------------------------------------------------------------------------- */
/*  NAVEGACAO                                                                 */
/* -------------------------------------------------------------------------- */

/** A ordem aqui define a ordem do menu e a numeração (01, 02, 03...). */
export const sections = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'stack', label: 'Stack' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'contato', label: 'Contato' },
] as const
