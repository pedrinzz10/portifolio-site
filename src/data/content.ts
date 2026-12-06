/**
 * ============================================================================
 *  TODO O CONTEUDO DO SITE MORA AQUI.
 *  Nenhum texto esta escrito dentro dos componentes: voce mexe so neste
 *  arquivo e o site inteiro se atualiza.
 * ============================================================================
 */

export type Link = {
  label: string
  href: string
}

export type ProjectImage = {
  /** Caminho a partir de public/. Ex: '/projects/pdv-lynx/kit.webp'. */
  src: string
  /** Descreve o que a tela mostra, para quem usa leitor de tela. */
  alt: string
  width: number
  height: number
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
  /** Ano ou periodo. Ex: '2025' ou '2024 a 2025'. */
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
  /**
   * Prints do projeto, a primeira é a principal. Aparecem sobre o swatch,
   * que vira a moldura. 'phone' mostra até 3 telas lado a lado; 'tablet'
   * mostra até 2, uma sobre a outra.
   */
  images?: ProjectImage[]
  device?: 'phone' | 'tablet'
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
  /** Como o nome quebra no hero. Cada linha recua mais que a anterior, e a
      última sai em tom mais fraco. Até 4 linhas têm recuo definido. */
  nameLines: ['Pedro', 'Henrique', 'Oliveira'],
  role: 'Desenvolvedor Full Stack',
  /** A parte entre *asteriscos* sai em italico serifado, destacada. */
  headline:
    'Do apoio logístico nas enchentes do RS a um sistema de vendas em produção: *aprendi a entregar sob pressão* antes de aprender a programar.',
  location: 'Osasco, SP',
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
    'Sou desenvolvedor full stack na Lynx Medical e estudante de Análise e Desenvolvimento de Sistemas na FIAP. Desde agosto de 2026 sou o único desenvolvedor de um sistema de vendas em produção, com estoque por lote e cálculo de frete para entrega. Cuido dele de ponta a ponta: levantamento com o negócio, backend, aplicativo, deploy e suporte depois que a funcionalidade vai ao ar.',
    'Desenvolvo principalmente em Java, com Spring Boot e Hibernate, e trabalho com SQL em Oracle e PostgreSQL. Escrevo testes unitários e de integração para o que entrego. Quando o projeto pede, também uso Node.js e React Native.',
    'Antes da tecnologia, trabalhei com logística na indústria, na Leidinger, com SAP WM, e servi um ano no Exército como soldado de Intendência. Estive na Operação Taquari II, nas enchentes do Rio Grande do Sul, e na Operação Perseu, cuidando de suprimento, armazenamento e distribuição. Por isso gosto de problemas que juntam as duas coisas: estoque, frete, entrega. É a área em que quero me aprofundar, com algoritmos de otimização.',
  ],
  /** Numeros de destaque. Mantenha 3: o layout foi desenhado para isso. */
  stats: [
    { value: '7', label: 'projetos no site' },
    { value: '1.383', label: 'testes automatizados no PDV' },
    { value: '2027', label: 'conclusão na FIAP' },
  ],
  /** Coluna lateral, em monoespaçada. */
  facts: [
    ['Formação', 'Análise e Desenv. de Sistemas, FIAP (dez/2027)'],
    ['Atualmente', 'Desenvolvedor Full Stack na Lynx Medical'],
    ['Foco', 'Java · Spring Boot · Hibernate · SQL'],
    ['Comunidade', 'SouJava'],
    ['Idiomas', 'Português (nativo) · Inglês (avançado) · Espanhol (intermediário)'],
  ] as [string, string][],
}

/* -------------------------------------------------------------------------- */
/*  STACK                                                                     */
/* -------------------------------------------------------------------------- */

/** Fita rolante no topo da seção. Curto e visual. */
export const marquee = [
  'Java',
  'Spring Boot',
  'Hibernate',
  'PostgreSQL',
  'RabbitMQ',
  'Docker',
  'Node.js',
  'TypeScript',
  'React Native',
  'React',
  'Angular',
]

export const stack: StackGroup[] = [
  {
    label: 'Linguagens',
    items: ['Java', 'SQL', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    label: 'Java e Spring',
    items: ['Spring Boot', 'Spring Data JPA', 'Hibernate', 'Spring Security', 'APIs REST', 'OpenAPI / Swagger'],
  },
  {
    label: 'Banco de dados',
    items: ['Oracle (SQL e PL/SQL)', 'PostgreSQL', 'MySQL', 'Flyway'],
  },
  {
    label: 'Testes',
    items: ['JUnit 5', 'Mockito', 'MockMvc', 'Jest'],
  },
  {
    label: 'Frontend e mobile',
    items: ['Angular', 'React', 'React Native'],
  },
  {
    label: 'DevOps e nuvem',
    items: ['Docker', 'GitHub Actions', 'Azure DevOps', 'Azure', 'Git', 'Maven', 'Gradle'],
  },
  {
    label: 'Também uso',
    items: ['Node.js', 'Express', 'Prisma', 'RabbitMQ'],
  },
  {
    label: 'Arquitetura',
    items: ['Camadas', 'Mensageria assíncrona', 'Idempotência', 'Controle de concorrência', 'ADRs'],
  },
]

/* -------------------------------------------------------------------------- */
/*  PROJETOS                                                                  */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    id: 'pdv-lynx',
    title: 'PDV Lynx Medical',
    tagline: 'Sistema de vendas em produção, usado no estande de congressos médicos',
    description:
      'Ponto de venda para a equipe comercial de uma distribuidora de dispositivos médicos vender no estande de congressos. Fui o único desenvolvedor: levantamento com o negócio, arquitetura, backend, app para tablet, deploy e suporte ao vivo no congresso de novembro de 2026. A mercadoria é entregue depois no consultório, então cada venda sai com estoque por lote (FEFO e validade), frete calculado por peso, valor e destino numa tabela de 10.200 células e pagamento no terminal do Mercado Pago integrado à venda. Contra cobrança dupla, usei idempotência, UPDATE condicional e advisory lock do PostgreSQL, testados com requisições simultâneas. São 379 commits e 1.383 testes automatizados em dois repositórios.',
    tech: [
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'React Native',
      'Expo',
      'TypeScript',
      'Jest',
      'Docker',
      'GitHub Actions',
    ],
    year: '2026',
    kind: 'Profissional · Lynx Medical',
    links: [],
    swatch: ['#B8894E', '#2A1B0C'],
    device: 'tablet',
    images: [
      {
        src: '/projects/pdv-lynx/carrinho-frete.webp',
        alt: 'Carrinho do PDV no tablet com itens, cliente de exemplo e frete calculado para o endereço de entrega',
        width: 1194,
        height: 834,
      },
      {
        src: '/projects/pdv-lynx/kit.webp',
        alt: 'Montagem de um kit no PDV, com os itens fixos e a escolha do tubo de CO2',
        width: 1194,
        height: 834,
      },
    ],
    featured: true,
  },
  {
    id: 'voz-e-via',
    title: 'Voz & Via',
    tagline: 'API Java de um app para idosos e pessoas com deficiência',
    description:
      'Global Solution da FIAP, em novembro de 2026. Fiz a API Java do app: pedido de socorro, assistente contra golpes e atendimento acessível. O alerta de socorro não se perde: o evento vai para o RabbitMQ só depois do commit, o consumidor é idempotente, com retry e DLQ, e o reenvio é automático se o broker cair. A IA usa Spring AI com OCI Generative AI, com RAG sobre uma base própria de golpes e regras determinísticas quando o modelo não responde. A arquitetura em camadas é verificada por testes com ArchUnit, e a API foi publicada no Azure App Service com pipeline no Azure DevOps. No app, fiz as telas de verificação de golpe e de pedido de ajuda.',
    tech: [
      'Java 21',
      'Spring Boot 4',
      'JPA / Hibernate',
      'Flyway',
      'Azure SQL',
      'Spring Security · JWT',
      'RabbitMQ',
      'Spring AI',
      'ArchUnit',
      'Azure DevOps',
    ],
    year: '2026',
    kind: 'FIAP · Global Solution',
    links: [{ label: 'GitHub', href: 'https://github.com/pedrinzz10/vivavoz' }],
    swatch: ['#5E9C74', '#12301F'],
    device: 'phone',
    images: [
      {
        src: '/projects/voz-e-via/golpe.webp',
        alt: 'Tela "É golpe?" do Voz & Via, com uma mensagem de falso parente classificada como provável golpe e os sinais encontrados',
        width: 412,
        height: 915,
      },
      {
        src: '/projects/voz-e-via/pedir-ajuda.webp',
        alt: 'Tela de pedido de ajuda do Voz & Via, com o botão para avisar os contatos de emergência e o atalho para ligar 192',
        width: 412,
        height: 915,
      },
      {
        src: '/projects/voz-e-via/inicio.webp',
        alt: 'Tela inicial do Voz & Via, com o botão de falar por voz, os atalhos do app e o botão de pedir ajuda',
        width: 412,
        height: 915,
      },
    ],
    featured: true,
  },
  {
    id: 'clyvo-vet',
    title: 'Clyvo Vet',
    tagline: 'Prontuário do pet que pertence ao tutor e acompanha o animal entre clínicas',
    description:
      'Challenge FIAP 2026, de maio a novembro, em sprints com a Clyvo Vet como empresa parceira. O histórico do animal tem três níveis de acesso, com consentimento do tutor. Assumi o backend Java, uma API REST com 84 endpoints, e o aplicativo mobile, com quatro perfis no mesmo app. Fiz a auditoria de arquitetura das APIs Java e .NET, e a decisão foi um banco único, com um escritor por tabela e a API Java dona do schema. Também implementei Idempotency-Key em pagamentos e agendamentos, corrigi uma falha de concorrência com pedidos simultâneos e refatorei o histórico clínico com testes de caracterização. Montei a base de doenças da saúde preditiva: 260 registros agregados de estudos públicos com cães, gatos, aves e répteis, que embasam o parecer da IA e a análise de reserva quando a IA não responde.',
    tech: [
      'Java 17',
      'Spring Boot 3.5',
      'JPA / Hibernate',
      'Oracle',
      'Flyway',
      'Docker',
      'React Native',
      'Expo',
      'TypeScript',
    ],
    year: '2026',
    kind: 'FIAP · Challenge',
    links: [
      { label: 'GitHub', href: 'https://github.com/Clyvovet-Challenge/clyvovet-backend-java' },
    ],
    swatch: ['#8FA6C9', '#101C35'],
    device: 'phone',
    images: [
      {
        src: '/projects/clyvo-vet/saude-preditiva.webp',
        alt: 'Card de saúde preditiva do Clyvo Vet, com as doenças mais comuns para a raça e a idade do pet e recomendações de checkup',
        width: 412,
        height: 915,
      },
      {
        src: '/projects/clyvo-vet/ficha-pet.webp',
        alt: 'Ficha do pet no Clyvo Vet, com porte, cor, sexo, nascimento e tutor',
        width: 412,
        height: 915,
      },
      {
        src: '/projects/clyvo-vet/historico.webp',
        alt: 'Histórico clínico do pet no Clyvo Vet, com alertas, vacinas, evolução de peso e linha do tempo',
        width: 412,
        height: 915,
      },
    ],
    featured: true,
  },
  {
    id: 'satmonitor',
    title: 'SatMonitor',
    tagline: 'API Java de monitoramento de satélites, com alerta por sensor',
    description:
      'Global Solution da FIAP, em junho de 2026. API REST em que operadores criam missões, vinculam satélites a sensores e recebem alertas quando uma leitura passa do limite. Rodou em Docker com PostgreSQL numa VM Azure, com CI/CD.',
    tech: ['Java 21', 'Spring Boot 3.4', 'HATEOAS', 'JWT', 'PostgreSQL', 'Docker', 'Azure'],
    year: '2026',
    kind: 'FIAP · Global Solution',
    links: [{ label: 'GitHub', href: 'https://github.com/pedrinzz10/satmonitor' }],
    swatch: ['#D6C6A0', '#3A2A18'],
    device: 'phone',
    images: [
      {
        src: '/projects/satmonitor/leituras.webp',
        alt: 'Leituras de um sensor térmico no SatMonitor, com a faixa de operação e cada leitura marcada como normal, alerta ou crítica',
        width: 412,
        height: 915,
      },
      {
        src: '/projects/satmonitor/alertas.webp',
        alt: 'Alertas ativos do SatMonitor, gerados por leituras acima do limite do sensor',
        width: 412,
        height: 915,
      },
      {
        src: '/projects/satmonitor/satelites.webp',
        alt: 'Missão no SatMonitor com dois satélites e seus dados de órbita',
        width: 412,
        height: 915,
      },
    ],
  },
  {
    id: 'porganization',
    title: 'POrganization',
    tagline: 'Compromissos, estudos e finanças num app só',
    description:
      'Organizador pessoal com uma tela "Hoje" que mostra o que fazer, o que revisar e o que pagar no dia. Backend em Java 21 e Spring Boot 4, frontend em Angular, login e banco no Supabase, testes de integração com Testcontainers. A base já está no ar e as outras partes estão em construção.',
    tech: ['Java 21', 'Spring Boot 4', 'Angular', 'PostgreSQL', 'Supabase', 'Testcontainers'],
    year: '2026',
    kind: 'Pessoal · Em andamento',
    links: [
      { label: 'GitHub', href: 'https://github.com/pedrinzz10/POrganization' },
      { label: 'Site', href: 'https://p-organization.vercel.app' },
    ],
    swatch: ['#6F8F9E', '#13232B'],
  },
  {
    id: 'uliclinica',
    title: 'Uliclínica',
    tagline: 'Site institucional de uma clínica médica no interior do Pará',
    description:
      'Trabalho freelance: site com especialidades, equipe, convênios, perguntas frequentes e contato pelo WhatsApp, seguindo as regras de publicidade médica do CFM. Todo o conteúdo fica separado dos componentes, então uma mudança pedida pela clínica é uma linha num arquivo de dados.',
    tech: ['React', 'TypeScript', 'Vite'],
    year: '2026',
    kind: 'Freelance',
    links: [{ label: 'Site', href: 'https://uliclinica.com' }],
    swatch: ['#A9B8A0', '#1E2A1E'],
    device: 'tablet',
    images: [
      {
        src: '/projects/uliclinica/inicio.webp',
        alt: 'Página inicial do site da Uliclínica, com a apresentação da clínica, o endereço e os botões para encontrar um profissional',
        width: 1280,
        height: 800,
      },
      {
        src: '/projects/uliclinica/especialidades.webp',
        alt: 'Seção de especialidades do site da Uliclínica, com cards de clínico geral, ginecologia, ortopedia e fisioterapia',
        width: 1280,
        height: 800,
      },
    ],
  },
  {
    id: 'programming-professor',
    title: 'Programming Professor',
    tagline: 'Uma skill que transforma geração de código em aula',
    description:
      'Skill pedagógica para o Claude baseada em metodologias de ensino de Harvard e do MIT: Taxonomia de Bloom, Scaffolding, Método Socrático e Deliberate Practice. Em vez de só cuspir código, ela entrega a solução completa e explica o conceito-chave por trás. Construí porque copiar código pronto não ensina nada.',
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
    period: 'mai/2025 a atual',
    title: 'Desenvolvedor Full Stack',
    org: 'Lynx Medical',
    kind: 'Trabalho',
    description:
      'Único desenvolvedor do sistema de vendas usado pela equipe comercial em congressos médicos: levantamento com o negócio, backend, aplicativo para tablet, deploy, operação e suporte no evento. Em produção desde agosto de 2026. Também desenvolvo os sites e plataformas web da empresa, como o Lynx Learning.',
    current: true,
  },
  {
    id: 'fiap',
    period: '2025 a 2027',
    title: 'Análise e Desenvolvimento de Sistemas',
    org: 'FIAP',
    kind: 'Formação',
    description:
      'Graduação com foco em desenvolvimento de software, banco de dados e metodologias ágeis, com conclusão prevista para dez/2027. Projetos entregues em formato de challenge, com empresa parceira e prazo reais.',
    current: true,
  },
  {
    id: 'exercito',
    period: 'jan/2024 a jan/2025',
    title: 'Soldado de Intendência',
    org: 'Exército Brasileiro · 2º Batalhão de Suprimento',
    kind: 'Serviço militar',
    description:
      'Suprimento, armazenamento e distribuição. Participei da Operação Taquari II, no apoio logístico às vítimas das enchentes do Rio Grande do Sul, e da Operação Perseu, um treinamento conjunto em que fiz o apoio logístico às tropas.',
  },
]

/** Aparecem numa grade compacta no fim da seção Trajetória. */
export const certifications: Certification[] = [
  { title: 'Google Cloud Engineering Certificate', issuer: 'Google Cloud · SENAI' },
  { title: 'Linux Fundamentos', issuer: 'FIAP' },
  { title: 'Google Cloud Computing Foundations', issuer: 'Google' },
  { title: 'Blockchain', issuer: 'FIAP' },
  { title: 'Computer Hardware Basics', issuer: 'Cisco' },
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
    'Estou aberto a oportunidades como desenvolvedor backend Java ou full stack. Se você tem uma vaga, um projeto ou só quer trocar ideia sobre código, a caixa de entrada está aberta.',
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
