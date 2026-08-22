export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  icon: string;
}

export interface Metric {
  value: string;
  label: string;
  sub: string;
}

export interface SprintContent {
  type: "text" | "bullets" | "image" | "images" | "cards" | "quote" | "metrics" | "personas" | "table";
  title?: string;
  text?: string;
  items?: string[];
  image?: string;
  imageCaption?: string;
  images?: { src: string; caption?: string }[];
  cards?: { icon?: string; title: string; desc: string }[];
  metrics?: Metric[];
  personas?: { name: string; age: string; role: string; desc: string; photo?: string; journeyImage?: string }[];
  tableHeaders?: string[];
  tableRows?: string[][];
}

export interface Sprint {
  label: string;
  title: string;
  subtitle?: string;
  sections: SprintContent[];
}

export interface BrandColors {
  primary: string;       // Cor principal do projeto (hex)
  secondary?: string;    // Cor secundária (hex)
  accent?: string;       // Cor de destaque/acento (hex)
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  category: string;
  color: string;
  brandColors?: BrandColors;
  emoji: string;
  year: string;
  role: string;
  duration: string;
  team: string;
  overview: string;
  problem: string;
  solution: string;
  process: ProcessStep[];
  metrics: Metric[];
  stakeholders: string[];
  methodologies: string[];
  gallery: string[];
  research?: string;
  researchInsights?: { title: string; detail: string }[];
  personas?: { name: string; age: string; role: string; desc: string }[];
  designPrinciples?: { title: string; desc: string }[];
  learnings?: string[];
  featuredImage?: string;
  processImage?: string;
  sprints?: Sprint[];
}

export const PROJECTS: Project[] = [
  {
    id: "guardia",
    title: "Guardiã",
    subtitle: "Uma solução ubíqua para aumentar a segurança de mulheres no campus da UFPE",
    desc: "Solução híbrida com app móvel e dispositivo vestível projetados para aumentar a segurança de mulheres no campus da UFPE, permitindo acionamento de emergência em menos de 2 segundos.",
    tags: ["UX/UI", "Mobile", "IoT", "Produto Físico", "Service Design"],
    category: "Mobile",
    color: "#891315",
    brandColors: {
      primary: "#891315",
      secondary: "#D4A84B",
      accent: "#F2D9A0",
    },
    emoji: "🔥",
    year: "2024",
    role: "Product Designer",
    duration: "4 meses",
    team: "5 pessoas",
    overview: "Guardiã é uma solução híbrida: um dispositivo vestível discreto (pulseira, colar, choker ou preso à capinha) integrado a um aplicativo de segurança. Permite pedir ajuda sem depender do celular. Projeto da disciplina de Design de Interfaces Ubíquas (UFPE), alinhado à ODS 5.",
    problem: "No campus da UFPE, 85,1% das estudantes não se sentem seguras com as medidas atuais. Metade das situações de vulnerabilidade acontece fora das áreas centrais — nos caminhos e zonas de transição entre prédios, onde faltam iluminação e fluxo de pessoas.",
    solution: "Um botão de pânico acionado por duplo clique ou voz, conectado a um app com rota compartilhada em tempo real, mapa colaborativo de segurança e sugestão de trajetos. Pedido de ajuda em menos de 2 segundos, sem precisar acessar o celular.",

    process: [
      { step: "01", title: "Escolha da ODS e Missões", desc: "Realizamos uma pesquisa sobre os Objetivos de Desenvolvimento Sustentável (ODS) da ONU a partir de uma excursão promovida pela UFPE. Durante esse processo, escolhemos trabalhar com a ODS 5 – Igualdade de Gênero. A partir dela, selecionamos três objetivos para explorar soluções utilizando tecnologia ubíqua.", icon: "🔍" },
      { step: "02", title: "Pesquisa", desc: "Com base no contexto selecionado, realizamos uma desk research e planejamos uma pesquisa quantitativa e qualitativa aplicada no campus da UFPE para compreender melhor como as mulheres percebem a segurança no local. Também realizamos benchmarking com soluções semelhantes para identificar referências e oportunidades.", icon: "🗺️" },
      { step: "03", title: "Definição", desc: "A partir dos resultados, definimos as necessidades e oportunidades para o desenvolvimento da solução construindo com base na análise de dados um mapa de calor do campus. Desenvolvimento da Persona e Protopersonas e Jornada do usuário. ", icon: "💡" },
      { step: "04", title: "Ideação", desc: "Brainstorming de Funcionalidades para o Produto Físico e Digital; Construção do Fluxograma do Aplicativo; Demonstração Relâmpago de Similares; ", icon: "🌐" },
      { step: "05", title: "Protótipo Físico e Digital", desc: "Protótipo de baixa, média e alta fidelidade no Figma com fluxos completos e protótipo conceitual do dispositivo físico em Blender. Desenvolvimento da Identidade visual Guardiã", icon: "🎨" },
      { step: "06", title: "Entrega", desc: "Desenvolvimento de uma História do Usuário para o Pitch. Impressão 3D de Protótipo. Documentação e Handoff para professor", icon: "✨" },
    ],
    metrics: [
      { value: "74", label: "Respondentes na pesquisa", sub: "estudantes de diferentes cursos" },
      { value: "85,1%", label: "Se sentem inseguras", sub: "com medidas atuais do campus" },
      { value: "97,3%", label: "Se locomovem a pé", sub: "dentro da universidade" },
      { value: "<2s", label: "Tempo de acionamento", sub: "emergência via dispositivo" },
    ],
    stakeholders: ["Estudantes do campus (74 respondentes)", "Seguranças do campus", "Coordenadores de curso", "Técnicos de câmeras da UFPE", "Equipe de projeto (5 integrantes)"],
    methodologies: ["Design Thinking", "Pesquisa Quantitativa e Qualitativa", "Personas e Jornada do Usuário", "Crazy 8s", "Design de Interfaces Ubíquas (UUI)", "Prototipagem em Alta Fidelidade"],
    featuredImage: "/assets/Mockup_Guardiã.png",
    processImage: "/assets/Processo.png",
    gallery: ["/assets/MockupGuardiaTelas1.png", "/assets/MockupGuardiaTelas2.jpg"],
    research: "Aplicamos um questionário online com 74 estudantes para entender a experiência real de segurança no campus: perfil, deslocamentos, percepção de segurança e satisfação com as medidas existentes. O dado que mudou o rumo do projeto: o problema não está nos edifícios, mas nos trajetos entre eles — 50% das situações de vulnerabilidade acontecem fora dos centros acadêmicos.",
    researchInsights: [
      { title: "Locomoção a pé", detail: "97,3% das estudantes se locomovem a pé dentro do campus — qualquer solução precisa funcionar para quem está caminhando." },
      { title: "Insegurança generalizada", detail: "85,1% das respondentes não se sentem seguras com as medidas atuais, mesmo sem ter presenciado ocorrências diretamente." },
      { title: "CFCH como área crítica", detail: "43,2% apontaram o CFCH como o local menos seguro — áreas vazias, ruas afastadas e períodos noturnos concentram a maior insegurança." },
      { title: "Subnotificação", detail: "47,3% das estudantes não se sentem à vontade para denunciar casos de assédio ou violência no campus." },
    ],
    personas: [
      { name: "Maria Cecília", age: "21 anos", role: "Persona Principal", desc: "Estudante de Psicologia no 5º período. Faz estágio no HC e caminha sozinha pelo campus, especialmente à noite. Não quer mudar sua rotina — quer se sentir segura enquanto vive a vida que já tem." },
      { name: "Erandir", age: "47 anos", role: "Segurança do campus", desc: "Precisa ser notificado rapidamente em casos de emergência para responder com agilidade." },
      { name: "Márcio", age: "36 anos", role: "Coordenador de curso", desc: "Responsável pela distribuição dos dispositivos e cadastro das estudantes no sistema." },
      { name: "Luiz", age: "40 anos", role: "Técnico de câmeras", desc: "Acessa imagens de segurança para auxiliar na verificação de ocorrências." },
    ],
    designPrinciples: [
      { title: "Desatenção", desc: "O dispositivo funciona de forma independente — em situação de risco, a usuária não precisa desbloquear o celular ou abrir um app." },
      { title: "Fluxo cognitivo", desc: "Interações mínimas para que a usuária mantenha o foco no ambiente ao redor, não na tecnologia." },
      { title: "Sem modelo", desc: "O dispositivo pode ser acionado por voz ou por toque, sem necessidade de navegar menus." },
      { title: "Medo de interação", desc: "O duplo clique evita acionamentos acidentais. Alertas falsos podem ser cancelados em segundos." },
      { title: "Padrões", desc: "O app aprende com o histórico de rotas e sugere caminhos familiares automaticamente." },
    ],
    learnings: [
      "Dados quantitativos mostram a dimensão do problema, mas relatos qualitativos revelam a experiência real das usuárias.",
      "Produtos de segurança precisam funcionar mesmo sob estresse — cada clique a mais é um clique que ela pode não conseguir dar.",
      "Design ubíquo não é sobre tecnologia invisível — é sobre tecnologia que respeita o contexto de quem usa.",
      "Este foi meu primeiro projeto com foco em design de sistemas ubíquos, ampliando minha visão sobre como tecnologia pode se integrar ao cotidiano.",
    ],
    sprints: [
      {
        label: "01. Escolha da ODS e Missões",
        title: "Entendendo o Problema",
        subtitle: "Nesta etapa, realizamos uma excursão pela UFPE para identificar potenciais problemas em sua organização e arquitetura que pudessem ser contemplados por um dos Objetivos de Desenvolvimento Sustentável (ODS). Durante a atividade, conduzida pelo professor Rafael Rattes, observamos diferentes áreas do campus e identificamos diversos locais com baixa iluminação e pouco monitoramento de segurança. Esses espaços também estão associados a relatos recorrentes de ocorrências que afetam a segurança das mulheres, o que despertou o interesse da equipe em investigar mais profundamente essa problemática.                ",
        sections: [
          { type: "text", title: "Escolha da ODS", text: "A partir dessa observação inicial, decidimos direcionar o projeto para a ODS 5 - Igualdade de Gênero, selecionando como norteadores os objetivos 5.1, 5.2 e 5.5. Esses objetivos se relacionam diretamente com a proposta do projeto, que busca contribuir para a redução da sensação de insegurança no campus, promover maior presença e participação das mulheres nos espaços universitários e diminuir os riscos enfrentados diariamente por meio de uma solução que integra produto digital e físico." },
          { type: "images", title: "Registro da Excursão", images: [
            { src: "/assets/AreaGuardia.jpg", caption: "Área do campus com baixa iluminação identificada durante a excursão" },
            { src: "/assets/AreaGuardia2.jpeg", caption: "Mapeamento de áreas críticas do campus UFPE" },
          ]},
          { type: "text", title: "Método Tiles IoT Toolkit", text: "Para definir as missões do projeto e construir a protopersona, utilizamos o Tiles IoT Toolkit — um kit de cartas de design voltado para a criação de soluções que envolvem Internet das Coisas. O toolkit nos auxiliou a mapear de forma estruturada os elementos-chave da solução: quem são os usuários, quais são seus comportamentos, em que contextos interagem com o ambiente e quais tecnologias poderiam ser aplicadas. Com base nessas combinações, formulamos as missões que guiariam o desenvolvimento do projeto e construímos uma protopersona inicial, sintetizando as principais necessidades e dores identificadas durante a excursão e a pesquisa preliminar." },
          { type: "bullets", title: "Missões", items: [
            "Sixth Sense: refere-se à soluções que tragam ao usuário uma sensação de percepção extra, similar a um superpoder. Justamente por isso escolhemos essa missão para nos nortear, desejamos prover às mulheres pela nossa solução empoderamento e por meio dele sua segurança.",
            "Safekeeping: refere-se à soluções que protejam o usuário ou algo valioso para ele. Essa missão se encaixa perfeitamente com a problemática que escolhemos, pois nosso objetivo é justamente criar uma solução que aumente a segurança das mulheres no campus da UFPE.",
            "Habit Changing: refere-se à soluções que incentivem mudanças de comportamento ou hábitos duradouros. Essa missão é relevante para o nosso projeto, pois queremos não apenas criar uma solução tecnológica, mas também promover uma mudança cultural em relação à segurança e à presença das mulheres nos espaços universitários.",
          ]},
          { type: "cards", title: "Aspectos Iniciais do Projeto", cards: [
            { icon: "📍", title: "Projeto Local", desc: "O projeto é focado inicialmente em solucionar a problemática de segurança no campus da UFPE, com possibilidades de expansão futuras." },
            { icon: "👤", title: "Protopersona", desc: "Maria Cecília, negra, estudante de Psicologia, baixa renda, mora em Paulista, departamento que mais frequenta é o CFCH" },
            { icon: "🗺️", title: "Solução Integrada", desc: "Nossa solução necessita ter uma integração forte entre produto e aplicativo, utilizando aspectos da tecnologia ubíqua" },
            { icon: "👥", title: "ODS 5", desc: "Sempre consultar durante o projeto o alinhamento com a ODS 5, foco norteador da solução." },
          ]},
        ],
      },
      {
        label: "02. PESQUISA",
        title: "Compreendendo a Realidade",
        subtitle: "Com base no contexto selecionado, realizamos uma desk research e planejamos uma pesquisa quantitativa e qualitativa aplicada no campus da UFPE para compreender melhor como as mulheres percebem a segurança no local.",
        sections: [
          { type: "text", title: "Desk Research & Benchmarking", text: "A desk research mapeou o contexto de violência de gênero em deslocamentos urbanos: 81% das mulheres já sofreram algum tipo de violência ao circular pela cidade (Instituto Patrícia Galvão) e 73% mudaram seus hábitos depois disso. Uma matéria da Folha de Pernambuco (2023) confirmou o recorte local: estudantes da UFPE apontam falta de segurança no campus.\n\nNo benchmarking, encontramos duas lacunas. As soluções digitais existentes têm interfaces pouco intuitivas — algumas já descontinuadas. Os dispositivos físicos são, em geral, voltados ao público idoso. Existe tecnologia viável, mas nenhuma solução pensada para a rotina de uma estudante universitária." },
          { type: "text", title: "Pesquisa Quantitativa", text: "Aplicamos um questionário online com 74 respostas de estudantes de diferentes cursos da UFPE para compreender perfil demográfico, frequência no campus, meios de locomoção, percepção de segurança e satisfação com as medidas existentes.\n\nOs dados mostraram que 97,3% das participantes se deslocam majoritariamente a pé dentro do campus e caminham sozinhas e acompanhadas em proporções semelhantes. A sensação de vulnerabilidade está mais associada aos deslocamentos entre os centros do que aos edifícios em si, especialmente em áreas com pouca movimentação ou iluminação." },
          { type: "image", image: "", imageCaption: "Dados da pesquisa quantitativa" },
          { type: "text", title: "Pesquisa Qualitativa", text: "Além dos dados quantitativos, incluímos perguntas abertas para captar percepções qualitativas sobre a rotina das usuárias, já que o tempo do projeto não permitiu entrevistas aprofundadas.\n\nA análise revelou que, ao transitarem por locais considerados perigosos, muitas mulheres adotam estratégias informais de proteção, principalmente avisar para alguém para onde estão indo (25 respostas) e compartilhar a localização em tempo real (19 respostas).\n\nIsso indica que a segurança frequentemente depende de redes de apoio pessoais e que a solução deveria se integrar a esses hábitos já existentes, direcionando o projeto para apoiar a segurança durante trajetos dentro do campus." },
          { type: "metrics", title: "Métricas da Pesquisa", metrics: [
            { value: "74", label: "Respondentes", sub: "estudantes de diferentes cursos" },
            { value: "85,1%", label: "Se sentem inseguras", sub: "com medidas atuais do campus" },
            { value: "97,3%", label: "Se locomovem a pé", sub: "dentro da universidade" },
            { value: "CFCH", label: "Centro de Filosofia e Ciências Humanas", sub: "Local crítico de insegurança" },
          ]},
          { type: "bullets", title: "Principais Descobertas", items: [
            "Apesar de que maior parte das usuárias não tenham presenciado algum caso de assédio ou violência dentro do campus, cerca de 85,1% delas não se sente segura com a medidas de segurança do local;",
            "Metade das questionadas consideram medianos o acolhimento e segurança no ambiente universitário, enquanto nenhuma considera o ideal.",
            "50% das situações de vulnerabilidade acontecem fora dos centros acadêmicos",
            "Elas já adotam estratégias informais de proteçào como avisar para onde estão indo e compartilhar localização.",
            "43,2% apontaram o CFCH como o local menos seguro do campus",
          ]},
          { type: "image", image: "", imageCaption: "Visualização das principais descobertas da pesquisa" },
          { type: "image", image: "/assets/AreaGuardia3.jpeg", imageCaption: "Área do CFCH identificada como zona crítica de insegurança" },
          { type: "table", title: "Análise de Concorrentes — Produto Digital", tableHeaders: ["Produto", "Descrição", "Pontos Fortes", "Limitações"], tableRows: [
            ["Todas por Uma", "App de segurança pessoal com botão de pânico e rastreamento GPS", "Alertas para contatos de emergência, rastreamento em tempo real", "Interface pouco intuitiva, descontinuado"],
            ["ISA.bot", "Acionamento de serviços de emergência com um toque", "Integração com smart devices, resposta rápida", "Limitado a regiões dos EUA"],
            ["Lady Drivers", "Aplicativo de transporte exclusivo para mulheres por motoristas, também, mulheres", "Dados coletivos, acompanhamento da rota em tempo real", "Alto preço e navegação travada"],
          ]},
          { type: "table", title: "Análise de Concorrentes — Produto Físico", tableHeaders: ["Produto", "Descrição", "Pontos Fortes", "Limitações"], tableRows: [
            ["Guarded Bus Stop", "Dispositivo vestível com botão de pânico discreto", "Design discreto, fácil acionamento", "Voltado ao público geral, não específico para contexto universitário"],
            ["Invisawear", "Joia/acessório com botão de emergência integrado", "Estética discreta, envio de localização", "Dependência de smartphone por perto, custo elevado"],
          ]},
          { type: "text", title: "Conclusões da Análise de Concorrentes", text: "Nenhuma solução analisada resolve o problema por completo. Os apps dependem inteiramente do celular na mão — justamente o que não acontece em uma situação de risco. Os dispositivos físicos resolvem o acionamento rápido, mas são caros, importados e desenhados para outro público.\n\nA oportunidade está na integração: um vestível acessível que funciona sozinho, somado a um app que aproveita as redes de apoio que as estudantes já usam (avisar alguém, compartilhar localização) em vez de propor um comportamento novo." },
          { type: "cards", title: "Referências do Projeto", cards: [
            { icon: "💻", title: "Desk Research", desc: "Pesquisas relatando o tema da segurança feminina no Brasil e no campus UFPE foram feitas para entender o contexto." },
            { icon: "💬", title: "Pesquisa via Google Forms", desc: "Realizamos uma pesquisa com usuárias da UFPE, sobre suas percepções e experiências com segurança no ambiente universitário." },
          ]},
        ],
      },
      {
        label: "03. DEFINIÇÃO",
        title: "Mapeando o Ecossistema",
        subtitle: "A partir dos resultados da pesquisa, definimos as necessidades e oportunidades para o desenvolvimento da solução, construindo personas, a jornada do usuário e os princípios de design ubíquo que guiariam todo o projeto.",
        sections: [
          { type: "text", title: "Mapa de Calor do Campus", text: "Com base nos dados coletados, construímos um mapa de calor do campus identificando as áreas de maior risco e menor percepção de segurança. O mapa revelou que as zonas de transição entre centros acadêmicos concentravam os maiores índices de insegurança, especialmente em horários noturnos." },
          { type: "image", image: "", imageCaption: "Mapa de calor do campus UFPE com áreas de risco identificadas" },
          { type: "personas", title: "Personas do Projeto", personas: [
            { name: "Maria Cecília", age: "21 anos", role: "Persona Principal", desc: "Estudante de Psicologia no 5º período. Estagia no HC e caminha sozinha pelo campus, principalmente à noite. Não quer mudar a rotina — quer se sentir segura na rotina que já tem.", photo: "/assets/Maria_Cecília_Persona.png" },
            { name: "Erandir", age: "47 anos", role: "Segurança do campus", desc: "Precisa ser notificado imediatamente em uma emergência para chegar ao local a tempo.", photo: "/assets/Erandir_Persona.png" },
            { name: "Márcio", age: "36 anos", role: "Coordenador de curso", desc: "Responsável pela distribuição dos dispositivos e pelo cadastro das estudantes no sistema.", photo: "/assets/Márcio_Persona.png" },
            { name: "Luiz", age: "40 anos", role: "Técnico de câmeras", desc: "Acessa as imagens de segurança para verificar e documentar ocorrências.", photo: "/assets/Luiz_Persona.png" },
          ]},
          { type: "image", image: "/assets/Jornada_do_Usuário.png", imageCaption: "Mapeamento da Jornada do Usuário — Maria Cecília ao longo de sua rotina acadêmica e de deslocamento no campus" },
          { type: "text", title: "Insights e Aprendizados da Jornada", text: "O mapeamento detalhado da rotina de Maria Cecília — desde a chegada matutina no Hospital das Clínicas até a saída noturna do campus — permitiu identificar com precisão os momentos de maior fricção emocional e vulnerabilidade física ao longo do seu deslocamento.\n\nPrincipais conclusões extraídas da análise:\n\n• Picos de Vulnerabilidade nos Trajetos: Os momentos de maior estresse e sensação de risco não ocorrem dentro das salas de aula ou centros acadêmicos, mas nos trajetos a pé entre edifícios distantes, ruas desertas e pontos de ônibus mal iluminados durante a noite (com ênfase no entorno do CFCH).\n\n• Limitação das Estratégias Informais: Comportamentos que a usuária já adotava por conta própria (como fingir ligações telefônicas, acelerar o passo ou avisar contatos por mensagem) geram alta sobrecarga cognitiva, dividem a atenção visual com o celular e não proporcionam resposta rápida em casos de perigo iminente.\n\n• O Requisito Central do Acionamento 'Sem Tela': Em um cenário de ameaça real, exigir que a usuária retire o smartphone da bolsa, desbloqueie a tela e navegue por um aplicativo é inviável e coloca sua integridade em risco. Essa constatação consolidou o requisito primordial do projeto: um dispositivo vestível com acionamento físico imperceptível e instantâneo (menos de 2 segundos), aliado a um aplicativo com rotas inteligentes monitoradas." },
          { type: "bullets", title: "Princípios de Design Ubíquo (UUI)", items: [
            "Desatenção — o dispositivo funciona independente, sem precisar desbloquear o celular",
            "Fluxo cognitivo — interações mínimas para manter o foco no ambiente",
            "Sem modelo — acionamento por voz ou toque, sem navegar menus",
            "Medo de interação — duplo clique evita acionamentos acidentais",
            "Padrões — o app aprende com o histórico de rotas da usuária",
          ]},
        ],
      },
      {
        label: "04. IDEAÇÃO",
        title: "Da Ideia ao Conceito",
        subtitle: "Exploramos soluções através de brainstorming, Crazy 8s e análise de similares, convergindo para uma solução híbrida que combina aplicativo móvel e dispositivo vestível.",
        sections: [
          { type: "text", title: "Brainstorming de Funcionalidades", text: "Realizamos sessões de brainstorming para gerar ideias tanto para o produto digital quanto para o físico. Utilizamos a técnica Crazy 8s para explorar rapidamente múltiplas abordagens de interação, e uma Demonstração Relâmpago de similares para identificar padrões de sucesso no mercado." },
          { type: "text", title: "Construção do Fluxograma", text: "A partir das funcionalidades priorizadas, construímos o fluxograma completo do aplicativo, mapeando todas as telas e interações necessárias. O fluxo principal — do acionamento de emergência à notificação do segurança — foi otimizado para funcionar em menos de 2 segundos." },
          { type: "cards", title: "Funcionalidades Priorizadas", cards: [
            { icon: "🔴", title: "Botão de Pânico", desc: "Duplo clique no dispositivo vestível aciona emergência silenciosamente em menos de 2 segundos." },
            { icon: "🎤", title: "Comando de Voz", desc: "Alternativa ao toque: a palavra-chave 'Guardiã' ativa o modo emergência por voz." },
            { icon: "📡", title: "Rota Compartilhada", desc: "Compartilhamento em tempo real da localização com contatos de confiança durante deslocamentos." },
            { icon: "🔥", title: "Mapa de Calor", desc: "Mapa colaborativo de segurança alimentado por dados de ocorrências e avaliações das estudantes." },
          ]},
          { type: "quote", text: "\"A solução precisa funcionar mesmo quando a usuária está sob estresse — cada clique a mais é um clique que ela pode não conseguir dar.\"" },
        ],
      },
      {
        label: "05. PROTÓTIPO FÍSICO E DIGITAL",
        title: "Materializando a Solução",
        subtitle: "Desenvolvemos protótipos de baixa, média e alta fidelidade no Figma, além do protótipo conceitual do dispositivo físico em Blender, acompanhados da identidade visual completa da Guardiã.",
        sections: [
          { type: "text", title: "Protótipos Digitais", text: "O processo de prototipagem seguiu uma evolução gradual: começamos com wireframes de baixa fidelidade para validar a arquitetura de informação, evoluímos para protótipos de média fidelidade com interações básicas, e finalizamos com o protótipo de alta fidelidade no Figma com fluxos completos e micro-interações." },
          { type: "text", title: "Protótipo do Dispositivo Físico", text: "Paralelamente, modelamos o dispositivo vestível em Blender, explorando diferentes formas e materiais. O botão de pânico foi projetado para ser discreto e versátil — podendo ser usado como pulseira, colar, choker ou fixado à capinha do celular." },
          { type: "text", title: "Identidade Visual", text: "Desenvolvemos a identidade visual completa da Guardiã, incluindo logotipo, paleta de cores, tipografia e elementos gráficos. A marca transmite segurança e acolhimento, usando tons rosados que remetem à feminilidade sem infantilizar." },
          { type: "image", image: "/assets/MockupGuardiaTelas1.png", imageCaption: "Protótipo de alta fidelidade — telas principais do app Guardiã" },
          { type: "cards", title: "Entregas de Prototipagem", cards: [
            { icon: "📱", title: "App em Alta Fidelidade", desc: "Protótipo completo no Figma com todas as telas, fluxos e micro-interações do aplicativo." },
            { icon: "⌚", title: "Dispositivo Vestível 3D", desc: "Modelo conceitual em Blender do botão de pânico com variações de uso (pulseira, colar, choker)." },
            { icon: "🎨", title: "Brand Guidelines", desc: "Manual de identidade visual com logotipo, cores, tipografia e aplicações da marca Guardiã." },
          ]},
        ],
      },
      {
        label: "06. ENTREGA",
        title: "Do Protótipo à Apresentação",
        subtitle: "Finalizamos o projeto com a impressão 3D do protótipo físico, desenvolvimento da história do usuário para o pitch e documentação completa para handoff.",
        sections: [
          { type: "text", title: "História do Usuário", text: "Desenvolvemos uma narrativa envolvente para o pitch final, contando a história de Maria Cecília — desde sua rotina no campus até o momento em que a Guardiã transforma sua experiência de deslocamento. A história conecta dados reais da pesquisa com a solução proposta de forma empática." },
          { type: "text", title: "Impressão 3D", text: "O protótipo conceitual do dispositivo vestível foi materializado através de impressão 3D, permitindo demonstrar fisicamente o produto durante a apresentação. O modelo impresso incluiu as diferentes configurações de uso: pulseira, colar e fixação na capinha do celular." },
          { type: "bullets", title: "Entregas Finais", items: [
            "Protótipo de alta fidelidade no Figma com fluxos completos e interativos",
            "Modelo 3D impresso do dispositivo vestível em escala real",
            "Documentação completa do projeto com pesquisa, personas, jornada e decisões de design",
            "Pitch deck com história do usuário e demonstração da solução",
            "Handoff documentado para o professor com todas as especificações técnicas",
          ]},
          { type: "image", image: "/assets/MockupGuardiã.png", imageCaption: "Apresentação final do projeto com protótipo físico e digital" },
          { type: "quote", text: "\"O dispositivo pode ser usado como pulseira, colar, choker ou fixado à capinha do celular — a discrição é parte fundamental da segurança.\"" },
        ],
      },
    ],
  },
  {
    id: "letterboxd-redesign",
    title: "Letterboxd",
    subtitle: "Análise Ergonômica do Aplicativo Letterboxd com Proposta de Redesign",
    desc: "Investigação ergonômica do aplicativo Letterboxd (Android) para identificar pontos problemáticos de usabilidade e propor um redesign das páginas Inicial, Perfil e Filme, com base nas heurísticas de Nielsen, nos critérios de Bastien & Scapin e na norma ABNT ISO 9241-110.",
    tags: ["UX/UI", "Mobile", "Ergonomia", "Usability Testing", "Redesign"],
    category: "Mobile",
    color: "#FF8000",
    brandColors: {
      primary: "#FF8000",
      secondary: "#00E054",
      accent: "#40BCF4",
    },
    emoji: "🎬",
    year: "2025",
    role: "UX Researcher & Product Designer",
    duration: "4 meses",
    team: "2 pessoas",
    overview: "Relatório de pesquisa desenvolvido na disciplina DD074 - Introdução à Ergonomia (UFPE), com o objetivo de realizar uma análise ergonômica do aplicativo Letterboxd na versão Android, identificando pontos problemáticos e incongruências com a identidade visual e interface da versão Web, propondo um redesign qualitativo com usabilidade adequada.",
    problem: "Apesar da popularidade do Letterboxd como rede social voltada ao cinema, a experiência do usuário na versão Android apresenta desafios ergonômicos relevantes, especialmente quanto à navegabilidade, acessibilidade e clareza das informações. A ausência de tradução para o português, a organização pouco intuitiva dos menus e a falta de feedback em ações críticas dificultam o uso, principalmente para usuários novatos.",
    solution: "Após análise sincrônica comparativa com concorrentes (IMDb, Serializd, TV Time, Taste), questionário com 36 usuários e teste de usabilidade com 8 participantes, propusemos um redesign das páginas Inicial, Perfil e Filme: interface totalmente traduzida para português, remoção de anúncios intrusivos, barra de navegação inferior reorganizada, busca em destaque no topo, acesso rápido ao perfil e estatísticas, e reorganização da hierarquia visual das informações do filme, mantendo a identidade visual e paleta de cores original da marca.",
    process: [
      { step: "01", title: "Fundamentação Teórica", desc: "Levantamento das bases teóricas: critérios ergonômicos de Bastien & Scapin, heurísticas de usabilidade de Nielsen, norma ABNT ISO 9241-110 e metodologia projetual de Gui Bonsiepe.", icon: "📚" },
      { step: "02", title: "Ficha Técnica e Análise de Uso", desc: "Construção de ficha técnica do aplicativo e mapeamento sistemático das interações através do uso exploratório do app pelas pesquisadoras, com registro fotográfico dos problemas identificados.", icon: "🔍" },
      { step: "03", title: "Análise Sincrônica", desc: "Comparação ergonômica entre Letterboxd, IMDb, Serializd, TV Time e Taste, avaliando 5 tarefas principais segundo os 8 critérios de Bastien & Scapin, com notas ponderadas em escala Likert.", icon: "⚖️" },
      { step: "04", title: "Questionário", desc: "Aplicação de questionário online com 36 usuários da plataforma, investigando perfil sociodemográfico, hábitos de uso, satisfação e contato com outras plataformas.", icon: "📋" },
      { step: "05", title: "Teste de Usabilidade", desc: "Teste com 8 usuários iniciantes realizando 5 tarefas básicas, com cronometragem, gravação via Google Meet e entrevista pós-teste.", icon: "🧪" },
      { step: "06", title: "Redesign", desc: "Construção de personas, wireframes digitais no Figma das páginas Inicial, Perfil e Filme, com múltiplas alternativas testadas e versão final justificada com base nas heurísticas.", icon: "🎨" },
    ],
    metrics: [
      { value: "36", label: "Respondentes no questionário", sub: "usuários da plataforma" },
      { value: "8", label: "Participantes no teste de usabilidade", sub: "usuários iniciantes" },
      { value: "72,8%", label: "Nunca pensaram em abandonar o app", sub: "apesar das dificuldades relatadas" },
      { value: "50%", label: "Já sentiram dificuldade de uso", sub: "principalmente em tarefas básicas" },
    ],
    stakeholders: ["Usuários do Letterboxd (36 respondentes)", "Usuários iniciantes (8 participantes do teste)", "Profª. Laura Bezerra Martins (orientadora)", "Equipe de projeto (2 integrantes)"],
    methodologies: ["Heurísticas de Nielsen (1994)", "Critérios Ergonômicos de Bastien & Scapin (1993)", "Norma ABNT ISO 9241-110", "Metodologia Projetual de Gui Bonsiepe", "Escala de Likert", "Análise Sincrônica Comparativa", "Teste de Usabilidade Moderado", "Questionário Google Forms"],
    featuredImage: "/assets/LetterboxdMockup.png",
    processImage: "/assets/LetterboxdProcesso.jpg",
    gallery: ["/assets/LetterboxdMockup.png", "/assets/LetterboxdTelaInicial.png", "/assets/LetterboxdPerfilFinal.png", "/assets/LetterboxdPaginaFilme.png"],
    research: "A coleta de dados foi realizada em três frentes complementares: uma análise sincrônica comparativa entre o Letterboxd e 4 aplicativos concorrentes, um questionário remoto com 36 usuários da plataforma sobre hábitos e percepções de uso, e um teste de usabilidade moderado com 8 usuários iniciantes executando 5 tarefas básicas, seguido de entrevista.",
    researchInsights: [
      { title: "Barreira de idioma", detail: "O aplicativo é inteiramente em inglês, o que configura uma barreira de acessibilidade linguística para o público brasileiro, que corresponde à maioria da base de usuários." },
      { title: "Baixa orientação ao usuário", detail: "O app não oferece tutorial inicial. Na análise sincrônica ponderada, o Letterboxd obteve nota 2 (de 5) em Orientação do Usuário, a mais baixa entre os critérios avaliados." },
      { title: "Menus ocultos", detail: "Funções relevantes, como o acesso ao perfil e às próprias listas, não estão disponíveis na tela inicial, exigindo navegação por uma aba lateral pouco intuitiva." },
      { title: "Desorientação generalizada", detail: "Todos os 8 participantes do teste de usabilidade relataram ter se sentido perdidos ou desnorteados em algum momento durante o uso do aplicativo." },
      { title: "Dificuldade em editar perfil", detail: "A Tarefa 4 (editar informações do perfil) foi a mais problemática, com duas desistências e redirecionamento inseguro para o site externo do Letterboxd." },
    ],
    personas: [
      { name: "Ana Clara", age: "22 anos", role: "A cinéfila", desc: "Estudante de Publicidade em Recife. Usa o Letterboxd principalmente para avaliar e escrever resenhas, seu principal hobby. Busca títulos fora do circuito comercial e deseja integrar suas resenhas a outras redes sociais como o Instagram.", photo: "/assets/AnaClara_Persona.png" },
      { name: "João Paulo", age: "17 anos", role: "O preservador de memórias", desc: "Estudante e morador de Recife, entusiasta da cultura geek. Usa o app como um 'arquivo pessoal' para criar listas temáticas e registrar sua trajetória audiovisual. Valoriza a personalização do perfil.", photo: "/assets/JoaoPaulo_Persona.png" },
    ],
    designPrinciples: [
      { title: "Consistência e padrões", desc: "Unificação da navegação e dos padrões visuais entre as páginas Inicial, Perfil e Filme, evitando fluxos divergentes como o redirecionamento ao navegador." },
      { title: "Visibilidade do status do sistema", desc: "Estatísticas do perfil, classificação indicativa dos filmes e status de login foram reposicionados em áreas de maior destaque." },
      { title: "Reconhecimento em vez de memorização", desc: "Barra de navegação inferior fixa com acesso direto às principais seções, substituindo o menu lateral oculto." },
      { title: "Redução da carga cognitiva", desc: "Remoção de anúncios intrusivos, simplificação do gráfico de nota média e agrupamento de ações relacionadas ao perfil na mesma tela." },
      { title: "Compatibilidade com o usuário", desc: "Tradução completa da interface para português, incluindo pôsteres e mensagens do sistema." },
    ],
    learnings: [
      "Um apelo estético minimalista não garante boa usabilidade — o excesso de minimalismo do Letterboxd compromete a clareza informacional e a navegação.",
      "Testes de usabilidade com usuários reais revelam pontos de atrito que a análise heurística sozinha não captura, como a desorientação quase unânime relatada pelos participantes.",
      "Barreiras de acessibilidade linguística podem coexistir com alta popularidade e retenção de usuários, mas ainda assim limitar significativamente a experiência.",
      "Aplicar critérios ergonômicos consolidados (Nielsen, Bastien & Scapin, ISO 9241-110) de forma sistemática permite transformar percepções subjetivas em decisões de redesign fundamentadas.",
    ],
    sprints: [
      {
        label: "01. FUNDAMENTAÇÃO TEÓRICA",
        title: "Bases da Análise Ergonômica",
        subtitle: "Levantamento teórico sobre ergonomia de interfaces digitais, heurísticas de usabilidade e normas técnicas que embasaram toda a análise e o redesign do aplicativo.",
        sections: [
          { type: "text", title: "Introdução", text: "Com o crescimento do consumo audiovisual e da participação em plataformas de catalogação e avaliação de filmes, o Letterboxd se destacou como uma das principais redes sociais voltadas ao cinema. Apesar da popularidade, a versão Android apresenta desafios ergonômicos relevantes, especialmente em navegabilidade, acessibilidade e clareza das informações." },
          { type: "bullets", title: "Objetivos Específicos", items: [
            "Avaliar a interface atual sob os princípios da ergonomia em interfaces humano-computador",
            "Identificar pontos de atrito na navegação, organização e apresentação de conteúdo",
            "Desenvolver uma proposta visual e funcional que otimize a experiência do usuário",
            "Justificar as decisões do redesign com base em boas práticas de UX/UI",
          ]},
          { type: "cards", title: "Bases Teóricas Utilizadas", cards: [
            { icon: "📐", title: "Bastien & Scapin (1993)", desc: "8 critérios ergonômicos: orientação, carga de trabalho, controle explícito, adaptabilidade, gerenciamento de erros, consistência, significado dos códigos e compatibilidade." },
            { icon: "🧭", title: "Heurísticas de Nielsen (1994)", desc: "10 princípios gerais de usabilidade, usados para identificar falhas comuns na interface e orientar o redesign." },
            { icon: "📏", title: "ABNT ISO 9241-110", desc: "Norma que define requisitos ergonômicos para sistemas interativos, usada para validar o alinhamento das propostas de melhoria." },
            { icon: "🛠️", title: "Metodologia de Gui Bonsiepe", desc: "Estruturação do processo projetual em fases: problematização, análise, definição, geração de alternativas e avaliação." },
          ]},
        ],
      },
      {
        label: "02. METODOLOGIA",
        title: "Diagnóstico do Aplicativo",
        subtitle: "Construção de uma ficha técnica do Letterboxd e análise sistemática de uso, mapeando funcionalidades, navegação e principais problemas ergonômicos identificados pelas pesquisadoras.",
        sections: [
          { type: "text", title: "Ficha Técnica", text: "Foi construída uma ficha técnica do aplicativo, adaptando a metodologia de INOCÊNCIA para uma interface digital, contemplando desde dados objetivos (fabricante, plataforma, peso) até critérios subjetivos como estética, funcionalidade e valor social. A análise revelou um desequilíbrio entre forma e função: o minimalismo visual compromete a clareza das informações e a navegação fluida." },
          { type: "table", title: "Ficha Técnica do Aplicativo (resumo)", tableHeaders: ["Critério", "Avaliação"], tableRows: [
            ["Funcionalidade", "Insatisfatória — interface pouco intuitiva dificulta a navegação"],
            ["Acabamento", "Tema padrão Android, sem animações ou transições complexas"],
            ["Estética", "Minimalismo exacerbado, carece de recursos visuais claros"],
            ["Aceitação", "Nota 4,2 na Play Store, mas com reclamações de idioma e contexto"],
            ["Ruído", "Propagandas interrompem a navegação geral entre telas"],
          ]},
          { type: "text", title: "Análise em Relação ao Uso", text: "O aplicativo foi utilizado e mapeado sistematicamente pelas pesquisadoras, com capturas de tela documentando cada problema identificado: idioma exclusivamente em inglês, menus ocultos na tela inicial, dois caminhos distintos e não explicados para a função de pesquisa, fluxo redundante para publicar resenhas, ausência de classificação indicativa visível e baixa legibilidade na página de atores." },
          { type: "bullets", title: "Principais Problemas Identificados", items: [
            "Aplicativo inteiramente em inglês, sem opção de tradução",
            "Menu de perfil e 'Minhas Listas' não estão na tela inicial",
            "Dois caminhos de pesquisa com a mesma nomenclatura, mas funções diferentes",
            "Fluxo de publicação de resenha pouco intuitivo, sem botão de postagem visível",
            "Ausência de classificação indicativa e avisos de conteúdo sensível",
            "Impossibilidade de salvar listas criadas por outros usuários",
            "Inconsistência visual entre as abas 'Bio' e 'Actor' da página de elenco",
          ]},
        ],
      },
      {
        label: "03. ANÁLISE SINCRÔNICA",
        title: "Comparando com a Concorrência",
        subtitle: "Avaliação ergonômica comparativa entre Letterboxd, IMDb, Serializd, TV Time e Taste, com base nos 8 critérios de Bastien & Scapin e em uma escala Likert ponderada.",
        sections: [
          { type: "text", title: "Protocolo de Análise", text: "A análise sincrônica foi conduzida por meio de um protocolo com 5 tarefas principais, avaliando cada aplicativo segundo perguntas orientadoras baseadas nos critérios ergonômicos de Bastien e Scapin, considerando número de cliques, alternativas de acesso, feedback em tempo real e resposta a erros." },
          { type: "table", title: "Resultado da Análise Sincrônica (médias ponderadas)", tableHeaders: ["Aplicativo", "Tipo", "Média Final"], tableRows: [
            ["IMDb", "Filmes e Séries", "4,0"],
            ["TV Time", "Filmes", "4,0"],
            ["Serializd", "Séries", "3,5"],
            ["Letterboxd", "Filmes", "3,3"],
            ["Taste", "Filmes e Séries", "3,0"],
          ]},
          { type: "text", title: "Discussão dos Resultados", text: "O IMDb e o TV Time se destacaram por equilibrar orientação, controle explícito e adaptabilidade, com navegação fluida e gestão eficiente de erros. O Letterboxd, apesar da boa personalização, foi prejudicado pela baixa compatibilidade linguística e pela carga de trabalho elevada decorrente da falta de feedback em ações simples." },
          { type: "bullets", title: "Comparativo com o Letterboxd", items: [
            "IMDb: melhores requisitos de senha, visualização de senha e mensagens de erro destacadas",
            "Serializd: possui tutorial detalhado, ausente no Letterboxd para usuários logados",
            "TV Time: totalmente em português, com botão de postagem visível na mesma tela da resenha",
            "Taste: personalização inicial por preferências, mas também restrito ao inglês",
          ]},
        ],
      },
      {
        label: "04. QUESTIONÁRIO",
        title: "Ouvindo os Usuários",
        subtitle: "Questionário online com 36 usuários da plataforma, investigando perfil sociodemográfico, hábitos de uso, satisfação e contato com aplicativos concorrentes.",
        sections: [
          { type: "metrics", title: "Perfil dos Respondentes", metrics: [
            { value: "36", label: "Respondentes", sub: "usuários do Letterboxd" },
            { value: "86,1%", label: "Entre 18 e 24 anos", sub: "público-alvo da plataforma" },
            { value: "61,1%", label: "Ensino Superior", sub: "cursando ou concluído" },
            { value: "50%", label: "Mulheres cisgênero", sub: "38,9% homens cis, 8,3% gênero neutro" },
          ]},
          { type: "bullets", title: "Hábitos de Uso", items: [
            "30,6% usam o app há mais de 2 anos; retenção alta mesmo com problemas de acessibilidade",
            "55,6% usam apenas quando têm interesse pontual em assistir a um filme",
            "86,1% usam o app principalmente para avaliar filmes; 61,1% para guardar memórias",
            "83,3% acessam pelo celular, majoritariamente por praticidade e falta de computador",
            "83,3% usam a função de avaliar filmes; apenas 2,8% leem o jornal/notícias do app",
          ]},
          { type: "text", title: "Satisfação com a Plataforma", text: "72,8% dos participantes afirmaram nunca ter pensado em abandonar o aplicativo, e 91,7% recomendariam o Letterboxd a outras pessoas. Ainda assim, 69% se posicionaram entre os níveis 'Neutro' e 'Satisfeito' na escala Likert de satisfação, indicando espaço claro para melhorias — 50% dos participantes relataram já ter sentido alguma dificuldade de uso, sendo 25% dificuldades persistentes." },
          { type: "bullets", title: "Contato com Concorrentes", items: [
            "52,8% conhecem outros aplicativos similares, mas 66,9% não possuem conta em nenhum deles",
            "Entre os que usam outras plataformas: 44,4% usam Serializd e 38,9% usam TV Time",
            "Preferência por concorrentes com foco em séries ou escopo mais amplo (filmes + séries)",
          ]},
        ],
      },
      {
        label: "05. TESTE DE USABILIDADE",
        title: "Observando o Uso Real",
        subtitle: "Teste moderado com 8 usuários iniciantes, executando 5 tarefas básicas cronometradas, seguido de entrevista sobre a experiência.",
        sections: [
          { type: "text", title: "Protocolo do Teste", text: "Os testes foram realizados via Google Meet com gravação de tela, com duração média de 20 a 30 minutos incluindo a entrevista. Cada usuário executou 5 tarefas: encontrar o gênero Comédia, buscar um filme específico, avaliar e resenhar um filme, editar informações do perfil e criar uma lista com no mínimo 2 filmes." },
          { type: "bullets", title: "Tarefas Mais Problemáticas", items: [
            "Tarefa 4 (editar perfil): 2 desistências, 1 bug reportado e forte insegurança com o redirecionamento ao site externo",
            "Tarefa 1 (encontrar gênero Comédia): tempos elevados e 1 desistência por dificuldade de localização",
            "Tarefa 3 (avaliar e resenhar): todos os usuários relataram confusão pela ausência de um botão claro de postagem",
          ]},
          { type: "text", title: "Resultados da Entrevista", text: "A maioria dos participantes classificou o primeiro uso como 'difícil' ou 'muito difícil'. Todos os 8 usuários relataram ter se sentido perdidos em algum momento da navegação. Metade relatou dificuldade em identificar a função de botões e atalhos. Apesar disso, o desejo de personalização do perfil foi recorrente, com baixa adesão à ideia de pagar pelos planos PRO ou PATRON para liberar esses recursos. Apenas 2 dos 8 participantes afirmaram que usariam o aplicativo novamente." },
          { type: "table", title: "Síntese da Entrevista Pós-Teste", tableHeaders: ["Aspecto", "Resultado"], tableRows: [
            ["Dificuldade no primeiro uso", "Maioria classificou como difícil ou muito difícil"],
            ["Sensação de desorientação", "100% dos participantes (8 de 8)"],
            ["Dificuldade com botões/atalhos", "50% dos participantes"],
            ["Usaria o app novamente", "Apenas 25% (2 de 8)"],
          ]},
        ],
      },
      {
        label: "06. REDESIGN",
        title: "Da Análise à Proposta Visual",
        subtitle: "Construção de personas, definição de requisitos de usabilidade e prototipagem no Figma das páginas Inicial, Perfil e Filme, testando alternativas antes da versão final.",
        sections: [
          { type: "personas", title: "Personas do Projeto", personas: [
            { name: "Ana Clara", age: "22 anos", role: "A cinéfila", desc: "Estudante de Publicidade em Recife. Usa o Letterboxd principalmente para avaliar e escrever resenhas, seu principal hobby. Busca títulos fora do circuito comercial e deseja integrar suas resenhas a outras redes sociais como o Instagram.", photo: "/assets/AnaClara_Persona.png" },
            { name: "João Paulo", age: "17 anos", role: "O preservador de memórias", desc: "Estudante e morador de Recife, entusiasta da cultura geek. Usa o app como um 'arquivo pessoal' para criar listas temáticas e registrar sua trajetória audiovisual. Valoriza a personalização do perfil.", photo: "/assets/JoaoPaulo_Persona.png" },
          ]},
          { type: "table", title: "Requisitos de Usabilidade do Redesign", tableHeaders: ["Requisito", "Relevância (1-5)"], tableRows: [
            ["Praticidade", "5"],
            ["Ergonomia", "5"],
            ["Conveniência", "4"],
            ["Percepção", "4"],
            ["Segurança", "3"],
          ]},
          { type: "text", title: "Página Inicial", text: "A barra de navegação inferior passou a conter acesso direto às principais seções, substituindo o menu lateral oculto. A busca ganhou destaque fixo no topo, o acesso ao perfil foi realocado para o cabeçalho, e uma seção de atividades de amigos passou a concentrar as interações sociais ocorridas na ausência do usuário. Um rodapé com links de suporte e redes sociais também foi incorporado." },
          { type: "image", image: "/assets/LetterboxdTelaInicial.png", imageCaption: "Página Inicial final do redesign" },
          { type: "text", title: "Página de Perfil", text: "Entre quatro alternativas testadas, a versão final adotou abas minimalistas (Filmes, Resenhas, Listas, Diário), com destaque para filmes favoritos e atividade recente em primeiro plano, e estatísticas do perfil reposicionadas de forma compacta. O acesso à edição de foto e configurações foi centralizado na própria página, eliminando o redirecionamento ao navegador identificado como maior ponto de atrito no teste de usabilidade." },
          { type: "image", image: "/assets/LetterboxdPerfilFinal.png", imageCaption: "Página de Perfil final do redesign" },
          { type: "text", title: "Página do Filme", text: "A classificação indicativa e avisos de conteúdo foram reposicionados em áreas de maior destaque. O gráfico de distribuição de notas foi removido em favor de um valor numérico único, e a avaliação do filme passou a ser acessível tanto por botão direto quanto por atalho na barra de navegação, reduzindo a carga cognitiva e mantendo consistência com as demais telas." },
          { type: "image", image: "/assets/LetterboxdPaginaFilme.png", imageCaption: "Página do Filme final do redesign" },
          { type: "cards", title: "Principais Entregas do Redesign", cards: [
            { icon: "🌐", title: "Tradução Completa", desc: "Interface e pôsteres totalmente traduzidos para o português, endereçando a principal barreira de acessibilidade identificada." },
            { icon: "🚫", title: "Remoção de Anúncios", desc: "Eliminação de propagandas intrusivas que interrompiam a navegação entre listas e telas de filme." },
            { icon: "🧭", title: "Navegação Reorganizada", desc: "Barra inferior fixa com acesso direto às seções essenciais, substituindo o menu lateral oculto." },
            { icon: "🎨", title: "Identidade Preservada", desc: "Paleta de cores original mantida (verde, laranja e azul do Letterboxd) para garantir familiaridade e reduzir a curva de reaprendizado." },
          ]},
          { type: "quote", text: "\"O redesign proposto buscou responder a essas questões por meio de soluções fundamentadas nas heurísticas de Nielsen, nos critérios ergonômicos de Bastien & Scapin e na norma ABNT ISO 9241-110.\"" },
        ],
      },
    ],
  },
{
    id: "Redesign Craigslist",
    title: "Redesign Craigslist",
    subtitle: "Investigação e intervenção ergonômica completa do website de classificados mais icônico da internet, fundamentada na metodologia de Moraes & Mont'Alvão e nas heurísticas de Nielsen.",
    desc: "Redesign baseado em pesquisa ergonômica aprofundada — análises diacrônica e sincrônica, testes de usabilidade e validação com usuários reais — visando modernizar a experiência sem perder a essência da plataforma.",
    tags: ["Ergonomia", "UX Research", "Usabilidade", "Figma", "Redesign"],
    category: "Web",
    color: "#7A2486",
    emoji: "📌",
    year: "2025",
    role: "UX Designer & Pesquisadora",
    duration: "4 meses",
    team: "3 pessoas",
    overview: "Lançado em 1995, o Craigslist é uma das plataformas de classificados online mais longevas da internet — e também uma das que menos evoluiu visualmente. Este projeto, desenvolvido na disciplina de Ergonomia do Produto (UFPE), aplicou a metodologia de Moraes & Mont'Alvão (1998) para diagnosticar problemas estruturais de usabilidade e propor um redesign fundamentado em critérios ergonômicos consagrados (Bastien & Scapin) e nas heurísticas de Nielsen, com foco em adaptar a plataforma também ao contexto brasileiro.",
    problem: "Como modernizar uma plataforma com quase 30 anos de história — marcada por hierarquia visual fraca, inconsistência entre páginas, tradução incompleta, ausência de feedback do sistema e barreiras severas de acessibilidade — sem descaracterizar sua essência funcional e o vínculo afetivo de usuários antigos com a marca?",
    solution: "Reformulação estrutural orientada por critérios ergonômicos: padronização de identidade visual, hierarquização clara de categorias, feedback explícito em fluxos críticos, perfis de vendedores confiáveis, chat interno integrado, conformidade com WCAG e adaptação linguística completa ao português — tudo validado em duas rodadas de testes de usabilidade.",
    process: [
      { step: "01", title: "Apreciação Ergonômica", desc: "Ordenação hierárquica do sistema, fluxogramas ação-decisão e tabela função-informação-ação para mapear o SHTM.", icon: "🔬" },
      { step: "02", title: "Teste de Usabilidade Inicial", desc: "Sessões com usuários reais para identificar barreiras nos fluxos de criação de anúncio e busca.", icon: "👥" },
      { step: "03", title: "Diagnose Ergonômica", desc: "Análises diacrônica (1998–2024 via Wayback Machine), sincrônica e checklist heurístico.", icon: "📊" },
      { step: "04", title: "Projeção Ergonômica", desc: "Fluxograma reformulado, protótipos de baixa e alta fidelidade da nova identidade e fluxos.", icon: "✏️" },
      { step: "05", title: "Validação", desc: "Segunda rodada de testes de usabilidade comparando o redesign com a versão original.", icon: "✅" },
      { step: "06", title: "Detalhamento e Otimização", desc: "Refinamentos baseados no feedback dos usuários e mapeamento de otimizações futuras.", icon: "🛠️" },
    ],
    metrics: [
      { value: "27 anos", label: "De evolução analisada", sub: "diacrônica via Wayback Machine" },
      { value: "3 eixos", label: "Problemas categorizados", sub: "interacionais, informacionais e de acessibilidade" },
      { value: "WCAG", label: "Diretrizes adotadas", sub: "contraste, escala de fonte, navegação por teclado" },
      { value: "2 rodadas", label: "De testes com usuários", sub: "antes e depois do redesign" },
    ],
    stakeholders: ["Usuários compradores e vendedores", "Profª. Laura Bezerra Martins (orientação)", "Equipe de pesquisa (3 designers)", "Comunidade Craigslist (Reddit, Twitter, YouTube)"],
    methodologies: ["Moraes & Mont'Alvão (1998)", "Critérios de Bastien & Scapin", "Heurísticas de Nielsen", "Lei de Jakob", "Análise Diacrônica", "Análise Sincrônica", "Checklist Ergonômico", "Testes de Usabilidade", "WCAG"],
    gallery: ["#7A2486", "#A393FE", "#C485FB", "#F6E8FF", "#7A2486", "#A393FE"],
    research: "A pesquisa combinou observação direta do sistema, análise documental do histórico da plataforma (1998–2024) via Wayback Machine, pesquisa de campo virtual em comunidades online (Reddit, Twitter, YouTube) e dois ciclos de testes de usabilidade com usuários reais — antes e depois do redesign — para capturar evidências quantitativas e qualitativas das barreiras encontradas.",
    researchInsights: [
      { title: "Inconsistência entre páginas", detail: "Botões, links e textos mudavam de formatação entre seções, gerando sensação de falta de padrão e violando o critério de Homogeneidade/Coerência (Bastien & Scapin)." },
      { title: "Hierarquia visual fraca", detail: "O minimalismo mal planejado tornava a homepage carregada e fazia ações importantes parecerem 'escondidas', forçando navegação por tentativa e erro." },
      { title: "Tradução incompleta", detail: "Apesar da versão em português, fóruns, ajuda e etapas do fluxo de postagem permaneciam em inglês — fragmentando a experiência de usuários brasileiros." },
      { title: "Baixa autonomia para 45+", detail: "Usuários acima de 45 anos levaram em média 4 minutos por ação simples, evidenciando ausência de orientação contextual e feedback adequado." },
    ],
    personas: [
      { name: "Marcos", age: "52 anos", role: "Persona Principal", desc: "Pequeno comerciante que usa classificados para vender itens usados. Tem dificuldade com interfaces densas e abandona tarefas quando o sistema não dá feedback claro de progresso." },
      { name: "Júlia", age: "28 anos", role: "Compradora ativa", desc: "Procura imóveis e produtos de segunda mão. Espera filtros eficientes, hierarquia visual clara e canais de comunicação seguros com vendedores." },
      { name: "Roberto", age: "47 anos", role: "Anunciante recorrente", desc: "Publica vagas de emprego e serviços. Precisa de fluxos consistentes, perfis confiáveis e proteção contra golpes — algo que o sistema atual não oferece." },
    ],
    designPrinciples: [
      { title: "Consistência visual", desc: "Padronização completa de cores, tipografia, espaçamentos e componentes em todas as páginas — atendendo ao critério de Homogeneidade/Coerência de Bastien & Scapin." },
      { title: "Visibilidade do status", desc: "Feedback explícito em todas as etapas críticas (formulários, busca, navegação) por meio de barras de progresso, microtextos e alertas posicionados ao lado dos campos." },
      { title: "Reconhecimento sobre memorização", desc: "Categorias hierarquizadas, ícones explícitos com labels e padrões de interação alinhados à Lei de Jakob, reduzindo a carga cognitiva." },
      { title: "Acessibilidade incorporada", desc: "Conformidade com WCAG: contraste adequado, escalabilidade de fontes, navegação por teclado e localização linguística completa em português." },
    ],
    learnings: [
      "Modernizar um sistema legado exige equilíbrio: preservar o vínculo afetivo dos usuários com a marca enquanto se introduzem padrões contemporâneos de UX/UI.",
      "Ergonomia digital não é só estética — combinar critérios de Bastien & Scapin com as heurísticas de Nielsen oferece uma base de avaliação muito mais robusta do que cada framework isoladamente.",
      "A análise diacrônica (Wayback Machine) revelou padrões de estagnação invisíveis em testes pontuais: o Craigslist quase não evoluiu visualmente em 27 anos.",
      "Validar com usuários reais antes e depois do redesign foi essencial para confirmar que as mudanças não eram apenas 'mais bonitas', mas mensuravelmente mais usáveis.",
    ],
    sprints: [
      {
        label: "01. APRECIAÇÃO ERGONÔMICA",
        title: "Diagnosticando o Sistema",
        subtitle: "Aplicação da metodologia de Moraes & Mont'Alvão para situar o Craigslist em seu macrocontexto e mapear seus subsistemas.",
        sections: [
          { type: "text", title: "Sistema Humano-Tarefa-Máquina (SHTM)", text: "O Craigslist foi caracterizado como um sistema aberto inserido em supra-sistemas amplos (Internet global, economia digital, mercado C2C) e administrado pela Craigslist Inc. Internamente, o sistema se decompõe em subsistemas funcionais: motor de busca, sistema de anúncios (categorização e formulário de criação) e subsistema de criação/manutenção de contas. Essa ordenação hierárquica permitiu identificar a origem de disfunções com precisão." },
          { type: "bullets", title: "Problemas Identificados Inicialmente", items: [
            "Inconsistências visuais entre páginas — botões, links e textos com formatação variável",
            "Falhas de controle e liberdade do usuário — etapas pouco claras na criação de anúncios",
            "Minimalismo mal planejado — hierarquia visual fraca e organização pouco intuitiva",
            "Acessibilidade incompleta e baixa confiabilidade do sistema de login (apenas e-mail)",
          ]},
          { type: "cards", title: "Ficha Técnica do Objeto", cards: [
            { icon: "🌐", title: "Plataforma", desc: "Web — lançado em 1995 por Craig Newmark, em inglês como idioma principal." },
            { icon: "🇺🇸", title: "Público", desc: "Predominantemente estadunidense, jovens adultos e adultos em contextos de compra, venda e serviços." },
            { icon: "💰", title: "Modelo", desc: "Gratuito em sua maioria, com anúncios pagos em áreas de alta demanda." },
          ]},
        ],
      },
      {
        label: "02. TESTE DE USABILIDADE",
        title: "Ouvindo Usuários Reais",
        subtitle: "Sessões controladas para identificar barreiras concretas nos fluxos de criação de anúncio e busca.",
        sections: [
          { type: "text", title: "Protocolo de Teste", text: "O teste foi conduzido com participantes de diferentes faixas etárias e níveis de familiaridade com a plataforma. Cada participante executou tarefas-chave (criar uma conta, publicar um anúncio, buscar produtos por categoria) enquanto o pesquisador registrava tempo, cliques, hesitações e desistências." },
          { type: "bullets", title: "Principais Achados", items: [
            "Dois participantes desistiram de concluir tarefas específicas por frustração com a inconsistência do sistema",
            "Usuários acima de 45 anos levaram em média 4 minutos por ação considerada simples",
            "Participantes não conseguiam identificar se estavam avançando corretamente no fluxo de criação de anúncio",
            "Tradução incompleta forçou usuários brasileiros a alternar entre idiomas, interrompendo o fluxo natural",
          ]},
          { type: "quote", text: "\"Parecia que o site pedia para a gente adivinhar o próximo passo.\" — Relato recorrente entre os participantes do teste" },
        ],
      },
      {
        label: "03. PROBLEMATIZAÇÃO",
        title: "Categorizando as Falhas",
        subtitle: "Sistematização dos problemas em três eixos: interacionais, informacionais e de acessibilidade.",
        sections: [
          { type: "cards", title: "Três Eixos de Problemas", cards: [
            { icon: "🔁", title: "Interacionais", desc: "Inconsistência entre páginas, ausência de feedback adequado e falta de padrões reconhecíveis (violação da Lei de Jakob)." },
            { icon: "📰", title: "Informacionais", desc: "Hierarquia visual fraca, alta carga cognitiva na leitura e ausência de orientações claras sobre as tarefas." },
            { icon: "♿", title: "Acessibilidade", desc: "Tradução incompleta, contraste mal planejado, falta de ajustes de fonte e baixo suporte para usuários 45+." },
          ]},
          { type: "bullets", title: "Heurísticas e Critérios Violados", items: [
            "Visibilidade do Status do Sistema (Nielsen, 1994) — sem indicadores de progresso em fluxos críticos",
            "Consistência e Padrões (Nielsen, 1994) — interfaces previsíveis quebradas entre páginas",
            "Condução e Controle Explícito (Bastien & Scapin, 1993) — usuário não consegue gerenciar seu progresso",
            "Homogeneidade/Coerência (Bastien & Scapin, 1993) — fragmentação linguística e visual",
          ]},
        ],
      },
      {
        label: "04. DIAGNOSE",
        title: "Análises Diacrônica e Sincrônica",
        subtitle: "Estudo da evolução da plataforma ao longo de 27 anos e comparação com concorrentes contemporâneos.",
        sections: [
          { type: "text", title: "Análise Diacrônica (1998–2024)", text: "Utilizando o Wayback Machine, mapeamos sete momentos-chave da evolução visual e funcional do Craigslist: 1998, 2000, 2004, 2006, 2010, 2016 e 2024. O resultado evidenciou estagnação significativa — a estrutura baseada em listas de links azuis sobre fundo branco permaneceu praticamente intacta por quase três décadas, contrastando com a evolução acelerada do design digital no mesmo período." },
          { type: "text", title: "Análise Sincrônica e Checklist", text: "Comparamos o Craigslist com plataformas contemporâneas equivalentes (OLX, Mercado Livre, Facebook Marketplace) e aplicamos um checklist ergonômico estruturado. A análise funcional confirmou que, embora todas as plataformas atendessem aos mesmos objetivos de classificados online, apenas o Craigslist mantinha uma estética e fluxos remanescentes da web dos anos 90." },
          { type: "quote", text: "\"O Craigslist permaneceu praticamente igual durante muitos anos, fazendo com que vários problemas estruturais se mantenham.\"" },
        ],
      },
      {
        label: "05. PROJEÇÃO",
        title: "Construindo o Redesign",
        subtitle: "Fluxogramas reformulados, protótipos de baixa e alta fidelidade da nova identidade e fluxos.",
        sections: [
          { type: "text", title: "Da Wireframe ao Hi-Fi", text: "A projeção começou pela reformulação dos fluxogramas — especialmente da área de Compras —, seguida por protótipos de baixa fidelidade que validaram a nova arquitetura de informação. Os protótipos de alta fidelidade abrangeram identidade visual completa, homepage, criação de conta e página de Compras, todos seguindo um sistema de design coerente." },
          { type: "cards", title: "Telas Redesenhadas", cards: [
            { icon: "🏠", title: "Homepage", desc: "Categorias hierarquizadas com ícones explícitos, busca em destaque e seções organizadas por relevância." },
            { icon: "👤", title: "Criar Conta", desc: "Fluxo simplificado com feedback em cada etapa e validação imediata dos campos." },
            { icon: "🛒", title: "Página de Compras", desc: "Filtros visuais, cards de anúncio padronizados e indicadores de confiança do vendedor." },
            { icon: "🎨", title: "Identidade Visual", desc: "Sistema completo de cores, tipografia e componentes — base para a padronização entre páginas." },
          ]},
        ],
      },
      {
        label: "06. VALIDAÇÃO E OTIMIZAÇÃO",
        title: "Refinando com Feedback",
        subtitle: "Segunda rodada de testes comparativos e melhorias incrementais baseadas nos achados.",
        sections: [
          { type: "text", title: "Otimizações Implementadas", text: "Após a validação, incorporamos otimizações estruturais: reorganização das categorias e hierarquia visual, melhoria de legibilidade com tipografia adequada, inclusão de indicadores de progresso, padronização de componentes e ajustes de acessibilidade dentro das diretrizes WCAG. Acrescentamos também perfil de vendedores com avaliações e um chat interno que substitui o antigo modelo de comunicação por e-mail." },
          { type: "bullets", title: "Refinamentos Pós-Feedback", items: [
            "Acesso facilitado à página de dúvidas no rodapé do site",
            "Feedback visual reforçado no botão principal do formulário de criação de anúncio",
            "Conexão mais explícita entre ícones da barra lateral e suas respectivas páginas",
            "Manutenção do site em português em todas as seções, eliminando alternância entre idiomas",
          ]},
          { type: "cards", title: "Otimizações Futuras Mapeadas", cards: [
            { icon: "♿", title: "Acessibilidade ampliada", desc: "Modo escuro, ajuste de fonte e espaçamento, compatibilidade plena com leitores de tela." },
            { icon: "📊", title: "Dashboard para vendedores", desc: "Métricas de visualizações, cliques e mensagens recebidas por anúncio." },
            { icon: "🧭", title: "Onboarding inicial", desc: "Guias rápidos e pop-ups explicativos para usuários iniciantes." },
            { icon: "🎯", title: "Recomendação inteligente", desc: "Sugestões baseadas em comportamento de navegação e categorias relacionadas." },
          ]},
          { type: "quote", text: "\"A maioria dos problemas não aparece isoladamente — eles se combinam e tornam a experiência ainda mais cansativa.\" — Reflexão final da pesquisa" },
        ],
      },
    ],
  },
  {
    id: "wayfinding-stardew-valley",
    title: "Wayfinding em Stardew Valley",
    subtitle: "Marcos referenciais, memória espacial e navegação: uma investigação sobre wayfinding em ambientes virtuais",
    desc: "Pesquisa acadêmica que investiga como jogadores experientes se orientam espacialmente dentro de Stardew Valley, adaptando a metodologia de May et al. (2003) — criada originalmente para pedestres em centros urbanos — para o contexto de ambientes virtuais imersivos.",
    tags: ["UX Research", "Wayfinding", "Cognição Espacial", "Game Design", "Metodologia Científica"],
    category: "Research",
    color: "#5B8C3E",
    brandColors: {
      primary: "#5B8C3E",
      secondary: "#F4A73C",
      accent: "#2E4A62",
    },
    emoji: "🌾",
    year: "2026",
    role: "Pesquisadora UX",
    duration: "4 meses",
    team: "2 pessoas",
    overview: "Pesquisa da experiência do usuário em Wayfinding realizada durante a disciplina Design Social e Wayfinding. O projeto investiga o processo de deslocamento de jogadores experientes em Stardew Valley e identifica quais informações são percebidas como relevantes para a orientação espacial em ambientes digitais possibilitando no futuro uma melhora na projeção dos jogos.",
    problem: "Como os modelos clássicos de wayfinding urbano — pensados para pedestres em cidades reais — se comportam quando transpostos para um ambiente virtual? Faltava uma investigação empírica sobre quais tipos de informação (marcos, caminhos, elementos sazonais) os jogadores realmente utilizam para se orientar dentro de um jogo, e como fatores como a variação dia/noite afetam essa navegação.",
    solution: "Um experimento com 12 jogadores experientes, divididos em dois grupos — Mapa Cognitivo (evocação por memória) e Trajeto/Walkthrough (observação direta) — narrando em protocolo verbal seus deslocamentos por rotas diurnas e noturnas pré-definidas. As transcrições foram codificadas em quatro categorias cromáticas (marcos, vias, elementos sazonais/coletáveis e distância) e três funções informacionais (Prévia, Identificação, Confirmação), adaptando a taxonomia de May et al. (2003) ao ciberespaço.",
    process: [
      { step: "01", title: "Escolha do Objeto de Pesquisa", desc: "Comparação entre três ambientes virtuais candidatos — Minecraft, Museu MAMAM e Stardew Valley — avaliando viabilidade metodológica, padronização e potencial de coleta de dados.", icon: "🔍" },
      { step: "02", title: "Fundamentação Teórica", desc: "Levantamento de bases em Jack Nasar (imagem avaliativa dos lugares), Kevin Lynch (a imagem da cidade), Presson & Montello (pontos de referência na cognição espacial) e Andrade & Costa Filho (marcos afetivos).", icon: "📚" },
      { step: "03", title: "Desenvolvimento das Rotas Experimentais", desc: "Criação de dois mapas esquemáticos no Figma/FigJam a partir da cartografia oficial do jogo — uma rota diurna de alta interação e uma rota noturna com menor iluminação e pontos de parada.", icon: "🗺️" },
      { step: "04", title: "Recrutamento e Preparação", desc: "Recrutamento orgânico de 12 jogadores (18-30 anos) com experiência prévia no jogo, divididos simetricamente em dois grupos de 6. Preparação de saves padronizados e arquivo de instruções no FigJam.", icon: "👥" },
      { step: "05", title: "Aplicação dos Experimentos", desc: "Sessões remotas via Google Meet com protocolo verbal (think-aloud), gravadas em OBS Studio e transcritas com apoio de IA (Tactiq), comparando o grupo que navegou de memória com o que percorreu o jogo em tempo real.", icon: "🎙️" },
      { step: "06", title: "Codificação e Análise dos Dados", desc: "Análise de Conteúdo com taxonomia adaptada de May et al. (2003): reestruturação de categorias, agrupamento cromático analítico e fusão estrutural de nós e caminhos.", icon: "📊" },
    ],
    metrics: [
      { value: "12", label: "Jogadores experientes", sub: "2 grupos simétricos de 6 participantes" },
      { value: "854", label: "Citações de Marcos Referenciais", sub: "categoria mais citada nas transcrições" },
      { value: "91,7%", label: "Consideraram o percurso noturno mais difícil", sub: "vs. 8,3% para o percurso diurno" },
      { value: "75%", label: "Recorrem a mecanismos externos (Wiki)", sub: "para orientação logístico-temporal" },
    ],
    stakeholders: ["12 jogadores experientes de Stardew Valley (18-30 anos)", "Profª. Laura Bezerra Martins (orientadora)", "Mestranda Isabella Guerreiro Borges Leal (coorientação)", "Equipe de pesquisa (2 integrantes)"],
    methodologies: ["Metodologia de May et al. (2003)", "Análise de Conteúdo", "Protocolo Verbal (Think-Aloud)", "Estudo Comparativo entre Grupos", "Fundamentação em Kevin Lynch (1960)", "Fundamentação em Jack Nasar (1998)", "Presson & Montello (1988)", "Codificação por Categorias Cromáticas"],
    gallery: ["#5B8C3E", "#F4A73C", "#2E4A62", "#EFE3C8", "#5B8C3E", "#2E4A62"],
    research: "A coleta combinou dois protocolos experimentais complementares: o Grupo Mapa Cognitivo, que descreveu as rotas exclusivamente pela memória de longo prazo desenhando com a ferramenta caneta do Figma, e o Grupo Trajeto (Walkthrough), que percorreu as rotas dentro do jogo em tempo real, narrando verbalmente suas decisões sob observação síncrona dos pesquisadores. Todas as sessões foram gravadas em áudio e vídeo, transcritas e submetidas à Análise de Conteúdo segundo a taxonomia adaptada de May et al. (2003), com um questionário pós-teste complementar sobre perfil, hábitos e percepção de usabilidade do mapa nativo do jogo.",
    researchInsights: [
      { title: "Marcos como extensões afetivas", detail: "Os participantes descreviam residências não pelas características físicas, mas pela relação narrativa com os personagens que as habitam — 'a casa do Elliott, meu marido' — confirmando que landmarks em ambientes virtuais carregam significados afetivos, não apenas visuais." },
      { title: "Predomínio da categoria Marcos Referenciais", detail: "Com 854 citações, marcos referenciais superaram amplamente tipo de via (259) e elementos sazonais (396), reforçando que residências e estabelecimentos funcionam como 'faróis cognitivos' na navegação." },
      { title: "Rota noturna como ponto crítico", detail: "91,7% dos participantes classificaram o Mapa 2 (noturno) como mais desafiador — a pressão temporal do relógio do jogo transforma exploração contemplativa em navegação orientada pela urgência." },
      { title: "Mapa nativo pouco utilizado", detail: "Apesar de considerado fácil de usar, o mapa oficial do jogo foi pouco acessado pelos jogadores veteranos, que preferem mapas cognitivos consolidados — enquanto 75% recorrem a wikis externas para questões logístico-temporais, não espaciais." },
    ],
    personas: [
      { name: "Grupo Mapa Cognitivo", age: "6 participantes", role: "Evocação por memória", desc: "Descreveram as rotas exclusivamente com base na memória de longo prazo, desenhando o percurso no FigJam. Responsável por 64,2% das informações espaciais registradas — mapas cognitivos mais ricos em referências, porém sujeitos a lacunas de memória em áreas pouco visitadas." },
      { name: "Grupo Trajeto (Walkthrough)", age: "6 participantes", role: "Observação direta", desc: "Percorreram as rotas dentro do jogo em tempo real, narrando decisões por protocolo verbal. Responsável por 35,8% das citações — ainda assim, demonstraram dificuldades ao distinguir elementos visualmente semelhantes e maior insegurança no período noturno." },
    ],
    designPrinciples: [
      { title: "Marcos em pontos de decisão", desc: "Confirmando Presson & Montello (1988), marcos posicionados em nós/interseções são lembrados com mais precisão do que os localizados em trechos retos — relevante para o design de fases (level design)." },
      { title: "Landmarks emocionais", desc: "Elementos ligados a rotinas, personagens e vínculos afetivos funcionam como âncoras de orientação mais fortes do que estruturas puramente arquitetônicas." },
      { title: "Prévia arquitetônica", desc: "Estruturas de grande escala (residências, estabelecimentos) permitem antecipação espacial ('Prévia') antes mesmo dos pontos de decisão, funcionando como faróis cognitivos." },
      { title: "Suporte opcional e não intrusivo", desc: "Jogadores veteranos preferem preservar a estética 'sem guias' do jogo — qualquer mecanismo de apoio (waypoints, minimapa) deveria ser opcional para não comprometer a imersão." },
      { title: "Diferenciação sensível entre dia e noite", desc: "Mudanças ambientais (iluminação, pressão temporal) alteram significativamente a legibilidade espacial e devem ser consideradas no design de sistemas de navegação em jogos." },
    ],
    learnings: [
      "Em ambientes virtuais imersivos, os landmarks ultrapassam sua função de orientação espacial e são construídos também a partir de relações sociais, memórias e significados afetivos — não apenas de proeminência visual.",
      "A navegação em jogos é predominantemente guiada por validação visual imediata ('Identificação'), mas marcos de grande escala também sustentam antecipação espacial ('Prévia'), revelando uma dinâmica cognitiva mista.",
      "Condições ambientais dinâmicas (dia/noite) impactam diretamente a confiança do jogador em seu próprio mapa cognitivo, mesmo entre usuários com centenas de horas de experiência.",
      "Ferramentas de apoio à navegação nem sempre precisam resolver 'onde estou' — em Stardew Valley, a maior demanda dos jogadores era por informação logístico-temporal (rotinas de NPCs, ciclos sazonais), não geométrica.",
    ],
    sprints: [
      {
        label: "01. ESCOLHA DO OBJETO",
        title: "Definindo o Ambiente de Estudo",
        subtitle: "Entre 23 e 28 de abril de 2026, o grupo avaliou três ambientes virtuais candidatos para investigar processos de wayfinding, considerando viabilidade metodológica e potencial de coleta de dados.",
        sections: [
          { type: "text", title: "Critérios de Seleção", text: "A escolha do objeto de pesquisa exigiu equilibrar riqueza de marcos referenciais com padronização do ambiente entre participantes. Ambientes muito personalizáveis ou muito mediados pela interface comprometeriam a comparabilidade dos resultados." },
          { type: "table", title: "Comparação entre Candidatos", tableHeaders: ["Ambiente", "Ponto Forte", "Problema Identificado"], tableRows: [
            ["Minecraft", "Liberdade de exploração e construção de referências espaciais", "Geração procedural e alta personalização comprometem a comparabilidade entre participantes"],
            ["Museu MAMAM", "Ambiente cultural digital estruturado", "Navegação fortemente mediada pela interface, reduzindo o potencial analítico de wayfinding"],
            ["Stardew Valley", "Ambiente padronizado, estável e com marcos reconhecíveis", "Nenhum problema crítico identificado — selecionado como objeto de pesquisa"],
          ]},
          { type: "bullets", title: "Pontos Positivos do Stardew Valley", items: [
            "Ambiente padronizado e idêntico para todos os participantes",
            "Presença de marcos referenciais facilmente reconhecíveis",
            "Rotinas de navegação recorrentes que geram familiaridade",
            "Ciclo de dia e noite, permitindo comparação entre condições ambientais",
            "Facilidade de aplicação remota do experimento",
          ]},
          { type: "quote", text: "\"Embora se apresente em um ambiente cibernético, o jogo é uma representação lúdica da realidade e possui fatores semelhantes aos que podem ser observados na materialidade.\"" },
        ],
      },
      {
        label: "02. FUNDAMENTAÇÃO TEÓRICA",
        title: "Construindo o Repertório Conceitual",
        subtitle: "A pesquisa se apoia em quatro pilares teóricos clássicos da psicologia ambiental e do urbanismo, transpostos para o domínio dos ambientes digitais imersivos.",
        sections: [
          { type: "cards", title: "Bases Teóricas", cards: [
            { icon: "🧠", title: "Jack Nasar (1998)", desc: "A imagem avaliativa dos lugares: agradabilidade e despertar (arousal) como dimensões da resposta emocional ao ambiente construído." },
            { icon: "🏙️", title: "Kevin Lynch (1960)", desc: "Os cinco elementos da imagem da cidade — caminhos, limites, distritos, nós e marcos — como estrutura da legibilidade urbana." },
            { icon: "📍", title: "Presson & Montello (1988)", desc: "Marcos posicionados em pontos de decisão são lembrados com mais precisão do que os localizados em trechos retos do percurso." },
            { icon: "📸", title: "Andrade & Costa Filho (2023)", desc: "Marcos carregam significados culturais, psicológicos e afetivos, além da singularidade puramente física." },
          ]},
          { type: "text", title: "Por que May et al. (2003)?", text: "O estudo original de May et al. investigou requisitos informacionais de pedestres navegando em um centro urbano físico, dividindo participantes entre os que evocam o trajeto pela memória e os que o vivenciam por observação direta. Essa estrutura comparativa foi preservada integralmente na adaptação para o ciberespaço de Stardew Valley." },
        ],
      },
      {
        label: "03. DESENVOLVIMENTO DAS ROTAS",
        title: "Projetando os Estímulos Experimentais",
        subtitle: "A partir do mapa oficial do jogo, foram desenvolvidas iterativamente duas rotas esquemáticas — uma diurna e uma noturna — refinadas ao longo de várias versões até maio de 2026.",
        sections: [
          { type: "text", title: "Iteração dos Mapas", text: "A primeira versão do mapa (06/05) focou apenas na estrutura espacial, sem marcos visuais. A segunda versão introduziu contrastes em escala de cinza e elementos gráficos circulares, posteriormente removidos por aumentarem a complexidade sem ganho analítico. A rota diurna passou por uma primeira proposta (12/05) com ambiguidades direcionais na Torre do Mago, corrigida na versão final (15/05)." },
          { type: "bullets", title: "Rota Diurna Finalizada (amarelo neon)", items: [
            "Ponto 1: Fazenda do Jogador",
            "Ponto 2: Museu e Biblioteca do Vale do Orvalho",
            "Ponto 3: Minas",
            "Ponto 4: Armazém do Pierre",
            "Ponto 5: Casa na Fazenda do Jogador",
          ]},
          { type: "bullets", title: "Rota Noturna Finalizada (azul celeste)", items: [
            "Ponto 1: Peixaria",
            "Ponto 2: Saloon",
            "Ponto 3: Píer da Floresta",
            "Ponto 4: Fazenda do Jogador",
          ]},
          { type: "text", title: "Lógica de Design das Rotas", text: "A rota noturna foi projetada com menor número de pontos de parada e menos detalhamento informacional, simulando a redução de visibilidade e a pressão psicológica da penalidade de desmaio do personagem às 2h, conforme as regras do próprio jogo." },
        ],
      },
      {
        label: "04. RECRUTAMENTO E APLICAÇÃO",
        title: "Rodando o Experimento",
        subtitle: "12 participantes válidos foram recrutados organicamente e distribuídos em dois grupos experimentais, com sessões remotas conduzidas via Google Meet e gravadas em OBS Studio.",
        sections: [
          { type: "metrics", title: "Perfil da Amostra", metrics: [
            { value: "12", label: "Participantes válidos", sub: "2 grupos simétricos de 6" },
            { value: "66,7%", label: "Mulheres", sub: "33,3% homens" },
            { value: "18-30", label: "Faixa etária", sub: "maioria entre 20 e 26 anos" },
            { value: "1", label: "Substituição necessária", sub: "sessão descartada por inconsistência procedimental" },
          ]},
          { type: "cards", title: "Duas Dinâmicas Experimentais", cards: [
            { icon: "🧠", title: "Grupo Mapa Cognitivo", desc: "Instruções espaciais fornecidas exclusivamente pela memória de longo prazo, desenhando no FigJam com a ferramenta caneta." },
            { icon: "🎮", title: "Grupo Trajeto (Walkthrough)", desc: "Percurso ativo dentro do jogo, com save padronizado e acompanhamento síncrono via Google Meet, narrando por observação direta." },
          ]},
          { type: "text", title: "Instrumentos de Coleta", text: "Todas as sessões usaram protocolo verbal (think-aloud), foram gravadas em áudio e vídeo com OBS Studio e transcritas com apoio da IA Tactiq. Um questionário pós-teste em quatro blocos (perfil, percepção do trajeto, reconhecimento espacial e opinião sobre a interface) complementou a coleta." },
        ],
      },
      {
        label: "05. CODIFICAÇÃO DOS DADOS",
        title: "Adaptando a Taxonomia de May et al.",
        subtitle: "A matriz clássica de cinco categorias foi reestruturada em quatro eixos de adaptação para refletir as especificidades mecânicas e narrativas do ciberespaço de Stardew Valley.",
        sections: [
          { type: "bullets", title: "Quatro Eixos de Adaptação", items: [
            "Reestruturação da Taxonomia: substituição de 'nome/número da rua' por 'Elementos Coletáveis, Sazonais e Temporais'",
            "Agrupamento Cromático Analítico: codificação visual em blocos de cor (Azul = Marcos, Verde = Sazonais/Coletáveis, Vermelho = Vias, Amarelo = Distância)",
            "Escopo da Função da Informação: classificação em Prévia, Identificação e Confirmação",
            "Fusão Estrutural de Junções e Nós: marcação por tags (n) para Nós e (c) para Caminhos direto nas transcrições",
          ]},
          { type: "table", title: "Legenda do Sistema de Categorização", tableHeaders: ["Categoria", "Cor", "O que Representa"], tableRows: [
            ["Marco Referencial", "Azul", "Landmarks — residências, estabelecimentos, elementos icônicos"],
            ["Tipo de Via", "Vermelho", "Caminhos, pontes e estruturas de circulação"],
            ["Elementos Sazonais/Coletáveis", "Verde", "Recursos naturais, ciclos sazonais, itens efêmeros"],
            ["Distância", "Amarelo", "Menções a medidas espaciais abstratas"],
          ]},
          { type: "text", title: "Por que essa Adaptação era Necessária?", text: "A categoria 'nome/número da rua' do modelo original perdia sentido em um mundo sem toponímia urbana tradicional. Em contrapartida, o jogo introduz uma camada informacional inexistente no espaço físico: recursos que aparecem e desaparecem conforme a estação, o clima e o horário — daí a criação da categoria de elementos sazonais e coletáveis." },
        ],
      },
      {
        label: "06. RESULTADOS E DISCUSSÃO",
        title: "O que os Jogadores Revelaram",
        subtitle: "A análise das 12 sessões evidenciou o predomínio de marcos referenciais afetivos, a fragilidade da navegação noturna e uma relação seletiva dos jogadores com as ferramentas de apoio.",
        sections: [
          { type: "text", title: "Marcos como Extensões Narrativas", text: "Diferentemente da navegação urbana física, os participantes descreviam construções pela relação social construída no jogo — 'aqui tá a casa do Elliott, meu marido' — e não por características arquitetônicas. As maiores dificuldades de navegação ocorreram justamente em regiões com menor presença de personagens ou vínculos emocionais." },
          { type: "metrics", title: "Volume de Citações por Categoria", metrics: [
            { value: "854", label: "Marcos Referenciais", sub: "categoria dominante" },
            { value: "396", label: "Elementos Sazonais/Coletáveis", sub: "segunda categoria mais citada" },
            { value: "259", label: "Tipo de Via", sub: "categoria secundária de orientação" },
            { value: "66", label: "Distância", sub: "frequência bastante reduzida" },
          ]},
          { type: "bullets", title: "Três Padrões de Falha de Orientação", items: [
            "Lacunas de memória — em áreas pouco visitadas ou de baixa relevância na rotina do jogador",
            "Conflitos de identificação espacial — hesitação entre marcos parecidos, sobretudo em nós de decisão",
            "Desorientação visual durante o trajeto — mesmo no grupo com acesso ao cenário em tempo real",
          ]},
          { type: "text", title: "Dia vs. Noite: Uma Ruptura na Legibilidade", text: "91,7% dos participantes classificaram o percurso noturno como o mais desafiador. A pressão temporal do relógio do jogo transforma uma navegação anteriormente exploratória em uma navegação de urgência, na qual os jogadores passam a priorizar caminhos e marcos já consolidados pela familiaridade." },
          { type: "text", title: "O Papel Complementar das Ferramentas Externas", text: "Apesar de considerado fácil de usar, o mapa nativo foi pouco utilizado pelos jogadores veteranos. Em contrapartida, 75% recorrem a wikis externas — não para resolver dúvidas de geometria espacial, mas para questões logístico-temporais, como horários de NPCs e ciclos sazonais de plantio e pesca." },
          { type: "quote", text: "\"O ciberespaço do jogo não é armazenado como uma representação geométrica completa, mas como uma estrutura hierarquizada de caminhos, nós e marcos referenciais.\"" },
        ],
      },
    ],
  },
  {
    id: "Filtro Aqualis",
    title: "Filtro Aqualis",
    subtitle: "Redesign com foco em engajamento e impacto social",
    desc: "Baseado na Biomimética, o Filtro Aqualis é um sistema de purificação de água inspirado na estrutura dos filtros naturais encontrados em manguezais. O design combina eficiência, sustentabilidade e estética orgânica para oferecer uma solução acessível e de baixo impacto ambiental para comunidades com acesso limitado à água potável.",
    tags: ["Research", "UX", "Testes A/B"],
    category: "Web",
    color: "#C7C19D",
    emoji: "🌿",
    year: "2023",
    role: "UX Researcher & Designer",
    duration: "4 meses",
    team: "2 pessoas",
    overview: "A plataforma tinha 8.000 cadastros mas apenas 12% de ativação — usuários se cadastravam e nunca realizavam uma ação voluntária. O gap entre intenção e ação era o principal desafio.",
    problem: "Como transformar visitantes que têm boa vontade mas pouco tempo em voluntários ativos e recorrentes — removendo fricções e criando motivadores intrínsecos na experiência digital?",
    solution: "Redesenhamos o fluxo de match entre voluntários e causas com algoritmo de compatibilidade, sistema de progresso gamificado e lembretes contextuais baseados na disponibilidade do usuário.",
    process: [
      { step: "01", title: "Research Qualitativo", desc: "30 entrevistas com voluntários ativos, inativos e nunca-ativados para entender barreiras reais.", icon: "🎙️" },
      { step: "02", title: "Análise de Funil", desc: "Mapeamento de drop-off com Hotjar e Google Analytics: 78% do abandono no step de escolha de causa.", icon: "📉" },
      { step: "03", title: "Ideação", desc: "How Might We + Crazy 8s com os stakeholders. 3 conceitos prototipados rapidamente.", icon: "✏️" },
      { step: "04", title: "Teste de Conceito", desc: "Testes de usabilidade com 15 usuários por conceito. Conceito 2 venceu com 87% de preferência.", icon: "🏆" },
      { step: "05", title: "Refinamento", desc: "2 rodadas de iteração baseadas nos feedbacks. Foco em clareza, confiança e momentum.", icon: "🔄" },
      { step: "06", title: "Lançamento", desc: "Roll-out gradual para 20% → 50% → 100% da base com monitoramento em tempo real.", icon: "🎯" },
    ],
    metrics: [
      { value: "+60%", label: "Engajamento geral", sub: "usuários ativos mensais" },
      { value: "12→31%", label: "Taxa de ativação", sub: "cadastro → primeira ação" },
      { value: "+3.2k", label: "Novos voluntários", sub: "ativos em 90 dias" },
      { value: "–44%", label: "Tempo para match", sub: "de 8min para 4.5min" },
    ],
    stakeholders: ["ONG Parceiras (12)", "Coordenadores de Voluntariado", "Time de Produto", "Investidores de Impacto", "Voluntários Beta"],
    methodologies: ["Research Qualitativo", "Funil de Conversão", "Testes A/B", "Gamification Design", "Behavioral Design", "Growth Design"],
    gallery: ["#7A2486", "#312F63", "#A393FE", "#F6E8FF", "#7A2486", "#312F63"],
    research: "Conduzimos 30 entrevistas em profundidade com três perfis de voluntários: ativos (participam regularmente), inativos (se cadastraram mas pararam) e nunca-ativados (se cadastraram e nunca realizaram nenhuma ação). Complementamos com análise de funil usando Hotjar e Google Analytics para identificar onde exatamente o abandono acontecia.",
    researchInsights: [
      { title: "78% de abandono na escolha", detail: "O step de escolha de causa concentrava a maior taxa de abandono — excesso de opções e falta de orientação travavam os usuários." },
      { title: "Barreira do tempo", detail: "A maioria dos inativos não parou por falta de vontade, mas por perceber que as oportunidades exigiam mais tempo do que tinham." },
      { title: "Falta de feedback", detail: "Voluntários ativos relataram que nunca recebiam retorno sobre o impacto de suas ações, reduzindo a motivação para continuar." },
      { title: "Confiança como fator", detail: "Muitos nunca-ativados não confiavam nas ONGs listadas — faltavam avaliações, depoimentos e transparência sobre como as doações eram usadas." },
    ],
    personas: [
      { name: "Beatriz", age: "26 anos", role: "Persona Principal", desc: "Profissional de marketing com pouco tempo livre. Quer fazer voluntariado mas se sente sobrecarregada pelas opções e não sabe por onde começar." },
      { name: "Renato", age: "34 anos", role: "Voluntário inativo", desc: "Se cadastrou com entusiasmo mas nunca encontrou uma causa que combinasse com suas habilidades e disponibilidade." },
      { name: "Coordenadora Vera", age: "48 anos", role: "ONG parceira", desc: "Precisa de voluntários comprometidos e recorrentes, não de cadastros que nunca se convertem em ação." },
    ],
    designPrinciples: [
      { title: "Match inteligente", desc: "Algoritmo de compatibilidade conecta voluntários a causas com base em habilidades, localização e disponibilidade de horário." },
      { title: "Momentum", desc: "Micro-interações e progresso gamificado mantêm o engajamento — cada pequena ação é celebrada e visível." },
      { title: "Confiança progressiva", desc: "Avaliações, depoimentos e métricas de impacto constroem confiança gradualmente, sem exigir um leap of faith inicial." },
      { title: "Lembretes contextuais", desc: "Notificações baseadas na disponibilidade declarada do usuário, não em horários arbitrários." },
    ],
    learnings: [
      "O gap entre intenção e ação é um problema de design, não de motivação — as pessoas querem ajudar, mas a fricção é grande demais.",
      "Gamification funciona quando reforça motivadores intrínsecos (propósito, progresso, pertencimento), não quando é superficial.",
      "Roll-out gradual (20% → 50% → 100%) permitiu identificar e corrigir problemas antes de impactar toda a base.",
      "Testes de conceito com protótipos rápidos economizaram semanas de desenvolvimento ao validar a direção antes de investir em código.",
    ],
    sprints: [
      {
        label: "01. PESQUISA QUALITATIVA",
        title: "Ouvindo Quem Quer Ajudar",
        subtitle: "30 entrevistas em profundidade com três perfis de voluntários para entender barreiras reais à ação.",
        sections: [
          { type: "text", title: "Três Perfis, Três Histórias", text: "Entrevistamos voluntários ativos (participam regularmente), inativos (pararam após cadastro) e nunca-ativados (nunca realizaram nenhuma ação). Cada perfil revelou barreiras diferentes — mas todos compartilhavam uma coisa: a vontade genuína de ajudar." },
          { type: "bullets", title: "Barreiras por Perfil", items: [
            "Ativos: falta de feedback sobre impacto reduzia motivação para continuar",
            "Inativos: oportunidades exigiam mais tempo do que tinham disponível",
            "Nunca-ativados: excesso de opções e falta de orientação travavam a primeira ação",
            "Todos: falta de confiança nas ONGs listadas — sem avaliações ou transparência",
          ]},
          { type: "quote", text: "\"Eu quero ajudar, mas quando abro o app e vejo 200 causas, eu travo. Não sei por onde começar.\" — Beatriz, 26 anos" },
          { type: "metrics", title: "Métricas da Pesquisa", metrics: [
            { value: "+60%", label: "Engajamento geral", sub: "usuários ativos mensais" },
            { value: "12→31%", label: "Taxa de ativação", sub: "cadastro → primeira ação" },
            { value: "+3.2k", label: "Novos voluntários", sub: "ativos em 90 dias" },
            { value: "–44%", label: "Tempo para match", sub: "de 8min para 4.5min" },
          ]},
        ],
      },
      {
        label: "02. ANÁLISE DE FUNIL",
        title: "Onde o Abandono Acontece",
        subtitle: "Mapeamento de drop-off com Hotjar e Google Analytics para identificar os gargalos do funil de conversão.",
        sections: [
          { type: "text", title: "O Funil Quebrado", text: "A análise de funil revelou que 78% do abandono acontecia no step de escolha de causa — o paradoxo da escolha em ação. Complementamos os dados quantitativos com gravações de sessões no Hotjar para entender o comportamento real dos usuários na tela de escolha." },
          { type: "bullets", title: "Dados do Funil", items: [
            "Cadastro → Perfil completo: 64% de conversão (ok)",
            "Perfil → Escolha de causa: apenas 22% de conversão (gargalo crítico)",
            "Escolha de causa → Primeira ação: 89% de conversão (ok após a escolha)",
            "Tempo médio na tela de escolha: 8 minutos (vs. 2 min em telas anteriores)",
          ]},
          { type: "cards", title: "Padrões Observados no Hotjar", cards: [
            { icon: "🔄", title: "Scroll infinito", desc: "Usuários rolavam a lista de causas várias vezes sem clicar — paralisados pela quantidade de opções." },
            { icon: "↩️", title: "Volta ao início", desc: "34% dos usuários voltavam ao topo da lista após rolar até o final — sinal claro de indecisão." },
            { icon: "❌", title: "Abandono silencioso", desc: "A maioria saía sem interagir com nenhuma causa — simplesmente fechavam o app." },
          ]},
          { type: "personas", title: "Personas do Projeto", personas: [
            { name: "Beatriz", age: "26 anos", role: "Persona Principal", desc: "Profissional de marketing com pouco tempo livre. Quer fazer voluntariado mas se sente sobrecarregada pelas opções e não sabe por onde começar." },
            { name: "Renato", age: "34 anos", role: "Voluntário inativo", desc: "Se cadastrou com entusiasmo mas nunca encontrou uma causa que combinasse com suas habilidades e disponibilidade." },
            { name: "Coordenadora Vera", age: "48 anos", role: "ONG parceira", desc: "Precisa de voluntários comprometidos e recorrentes, não de cadastros que nunca se convertem em ação." },
          ]},
        ],
      },
      {
        label: "03. IDEAÇÃO",
        title: "Gerando Soluções Criativas",
        subtitle: "How Might We + Crazy 8s com stakeholders para gerar conceitos que resolvam o paradoxo da escolha.",
        sections: [
          { type: "text", title: "Sessão de Ideação", text: "Reunimos o time de produto, coordenadores de voluntariado e representantes das ONGs parceiras para uma sessão de ideação estruturada. Usamos How Might We para reframing do problema e Crazy 8s para gerar soluções rapidamente." },
          { type: "cards", title: "3 Conceitos Prototipados", cards: [
            { icon: "🎯", title: "Match por quiz", desc: "5 perguntas rápidas para sugerir causas compatíveis com perfil, habilidades e disponibilidade." },
            { icon: "🎮", title: "Jornada gamificada", desc: "Progresso visual com badges, streaks e impacto acumulado para manter engajamento." },
            { icon: "👥", title: "Onboarding social", desc: "Ver o que amigos apoiam e começar por causas validadas pela rede de confiança." },
          ]},
          { type: "quote", text: "\"E se ao invés de mostrar 200 causas, perguntássemos 5 coisas e mostrássemos 3 causas perfeitas?\" — Insight da sessão de How Might We" },
        ],
      },
      {
        label: "04. TESTE DE CONCEITO",
        title: "Validando com Usuários Reais",
        subtitle: "Testes de usabilidade com 15 usuários por conceito para identificar a solução mais promissora.",
        sections: [
          { type: "text", title: "Protocolo de Testes", text: "Testamos os 3 conceitos prototipados com 15 usuários cada, incluindo representantes dos 3 perfis identificados na pesquisa (ativos, inativos e nunca-ativados). Cada sessão incluiu tarefas específicas, think-aloud protocol e questionário pós-teste." },
          { type: "bullets", title: "Resultado dos Testes de Conceito", items: [
            "Conceito 2 (Match + Gamification) venceu com 87% de preferência geral",
            "Quiz de 5 perguntas reduziu tempo de match de 8min para 2min no protótipo",
            "Elemento social foi incorporado como feature secundária ao conceito vencedor",
            "Nunca-ativados tiveram a maior melhora: 0% → 73% de conclusão da primeira ação no protótipo",
          ]},
          { type: "cards", title: "Feedback por Perfil", cards: [
            { icon: "🟢", title: "Ativos", desc: "Adoraram o sistema de progresso e badges — 'finalmente vou poder ver meu impacto acumulado'." },
            { icon: "🟡", title: "Inativos", desc: "O filtro por disponibilidade resolveu a principal barreira — 'agora sim consigo encaixar na rotina'." },
            { icon: "🔴", title: "Nunca-ativados", desc: "O quiz eliminou a paralisia de escolha — 'em 2 minutos já tinha uma causa que faz sentido pra mim'." },
          ]},
        ],
      },
      {
        label: "05. REFINAMENTO",
        title: "Iteração com Propósito",
        subtitle: "2 rodadas de iteração baseadas nos feedbacks, com foco em clareza, confiança e momentum.",
        sections: [
          { type: "text", title: "Foco nas 3 Dimensões", text: "Após os testes de conceito, realizamos 2 rodadas de refinamento focadas em três dimensões: clareza (simplificar textos e reduzir carga cognitiva), confiança (adicionar avaliações, depoimentos e métricas de impacto das ONGs) e momentum (celebrar cada micro-ação do voluntário para manter engajamento)." },
          { type: "cards", title: "Features Refinadas", cards: [
            { icon: "🧠", title: "Match inteligente", desc: "Algoritmo conecta voluntário a causa com base em habilidades, localização e disponibilidade." },
            { icon: "🏅", title: "Sistema de progresso", desc: "Badges, streaks e impacto acumulado visível — cada ação pequena é celebrada." },
            { icon: "⭐", title: "Trust score", desc: "ONGs com avaliações, depoimentos e métricas de impacto para construir confiança." },
            { icon: "🔔", title: "Lembretes contextuais", desc: "Notificações baseadas na disponibilidade declarada, não em horários arbitrários." },
          ]},
          { type: "bullets", title: "Mudanças da Iteração 2", items: [
            "Textos reduzidos em 40% — cada tela comunica uma ideia principal",
            "Trust score das ONGs visível já no card de resultado do match",
            "Animação de celebração após primeira ação concluída",
            "Onboarding de 5 telas reduzido para 3 com informação progressiva",
          ]},
        ],
      },
      {
        label: "06. LANÇAMENTO",
        title: "Roll-out Gradual",
        subtitle: "Lançamento progressivo para 20% → 50% → 100% da base com monitoramento em tempo real.",
        sections: [
          { type: "text", title: "Estratégia de Lançamento", text: "Optamos por um roll-out gradual em 3 fases para minimizar riscos: 20% da base por 2 semanas, depois 50% por mais 2 semanas, e finalmente 100%. Cada fase era monitorada em tempo real com dashboards de métricas-chave e canais de feedback direto com os usuários." },
          { type: "cards", title: "Resultados Finais", cards: [
            { icon: "📈", title: "+60% engajamento", desc: "Usuários ativos mensais cresceram 60% nos primeiros 90 dias após lançamento completo." },
            { icon: "🎯", title: "12% → 31% ativação", desc: "Taxa de ativação (cadastro → primeira ação) mais que dobrou com o novo fluxo." },
            { icon: "👥", title: "+3.2k voluntários", desc: "3.200 novos voluntários ativos nos primeiros 90 dias de operação." },
            { icon: "⏱️", title: "–44% tempo de match", desc: "Tempo para encontrar uma causa compatível caiu de 8min para 4.5min." },
          ]},
          { type: "quote", text: "\"Pela primeira vez eu senti que o app entendeu o que eu quero e quando eu posso ajudar.\" — Voluntária durante beta test" },
        ],
      },
    ],
  },
  {
    id: "foco",
    title: "Foco",
    subtitle: "Copiloto de Business Intelligence para donos de microempresas dominarem seu nicho de mercado",
    desc: "Copiloto de Business Intelligence focado em orientação estratégica e posicionamento digital, que ajuda donos de microempresas de Recife a saírem da paralisia decisória e do marketing sem estratégia através de recomendações de IA baseadas em dados de estoque e comportamento do público.",
    tags: ["UX/UI", "Business Intelligence", "IA Generativa", "Mobile", "Product Design"],
    category: "Mobile",
    color: "#16A34A",
    brandColors: {
      primary: "#16A34A",
      secondary: "#452254",
      accent: "#313c73",
    },
    emoji: "🎯",
    year: "2026",
    role: "Product Designer",
    duration: "4 meses",
    team: "Equipe 6",
    overview: "Foco é um copiloto de Business Intelligence para donos de microempresas em Recife. Traduz dados complexos — estoque parado, tendências de nicho, comportamento do público — em uma ação simples por dia. Projeto da disciplina de Projetão (UFPE, 2026.1).",
    problem: "Microempresários de bairro dependem do movimento da rua e quase não existem no digital. Faltam tempo, verba e letramento técnico para mudar isso. O resultado é estoque parado e clientes irregulares, num cenário em que 52,5% dos jovens decidem o que comprar pelas redes sociais.",
    solution: "Um copiloto estratégico que diz ao lojista quem atrair e como se comunicar. A IA cruza estoque parado com tendências de nicho para sugerir a ação do dia (\"Nicho de planners está em alta; use seus adesivos de luxo\"), entrega legendas e hashtags prontas e transforma métricas em orientações do tipo \"o que fazer hoje\". Conceito: Duolingo + mentor de marketing digital.",
    process: [
      { step: "01", title: "Temática", desc: "Definição do problema central de visibilidade digital de microempresas em Recife a partir de desk research sobre maturidade digital e comportamento do consumidor pernambucano.", icon: "🔍" },
      { step: "02", title: "Oportunidades", desc: "Pesquisa de campo com visitas e entrevistas em 7 microempresas do Centro do Recife e com um Gestor de Mercado Digital do SEBRAE, mapeando dores, desejos, gambiarras e artefatos já usados pelos lojistas.", icon: "🗺️" },
      { step: "03", title: "Similares", desc: "Benchmarking com soluções como Shopee, Google Meu Negócio, SEBRAE Consultorias, Canva, Duolingo e Meta Business Suite, comparando funcionalidades, valores entregues e valores não entregues.", icon: "💡" },
      { step: "04", title: "Oportunidades (Direcionamento Estratégico)", desc: "Comparação entre um foco operacional (execução) e um foco em Business Intelligence (estratégia); definição do mercado-alvo, cliente e usuário; mapeamento da jornada atual da persona Dona Socorro.", icon: "🌐" },
      { step: "05-06", title: "Proposta", desc: "Construção da matriz Eliminar-Reduzir-Aumentar-Criar (Blue Ocean Strategy), redesenho da jornada da persona com a solução (Dona Socorro - Depois) e estruturação do Business Lean Canvas.", icon: "🎨" },
      { step: "07", title: "MVP — Pitch e Funcionalidades", desc: "Definição do pitch, mapeamento do que a solução faz e não faz, desenho do fluxograma de cadastro/login e detalhamento da oferta de valor (Feed de Missões, Central Integrada de Gestão).", icon: "✨" },
      { step: "08", title: "Identidade Visual", desc: "Criação do nome e conceito da marca Foco (Atenção e Objetivos) + Eco (Comunicação que se espalha) e definição da paleta de cores.", icon: "🎨" },
    ],
    metrics: [
      { value: "7", label: "Microempresas entrevistadas", sub: "pesquisa de campo no Centro do Recife" },
      { value: "62,5%", label: "Não consideram sua atração de clientes satisfatória", sub: "lojistas entrevistados" },
      { value: "50%", label: "Apontam falta de conhecimento técnico", sub: "maior entrave em letramento digital" },
      { value: "37/80", label: "Indicador de Maturidade Digital (IMD)", sub: "média para pequenos negócios no Brasil — dados Impulsiona SEBRAE" },
      { value: "52,5%", label: "Baseiam decisões de compra em redes sociais", sub: "jovens de 18-29 anos — pesquisa SEBRAE/Fecomércio PE" },
      { value: "40 mil", label: "Novas microempresas abertas em Recife em 2025", sub: "um terço ainda busca apoio digital" },
    ],
    stakeholders: ["Donos de microempresas com CNPJ em Recife", "Vendedores, gerentes e lojistas", "Gestor de Mercado Digital e Analista do SEBRAE", "Clientes finais das microempresas", "Equipe de projeto (Equipe 6)"],
    methodologies: ["Desk Research", "Pesquisa de Campo (visitas e entrevistas)", "Benchmarking", "Blue Ocean Strategy (Matriz ERAC)", "Persona e Jornada do Usuário", "Business Lean Canvas", "Prototipagem de Fluxo (Fluxograma)"],
    featuredImage: "/assets/FocoMockup.png",
    gallery: ["/assets/FocoMockup.png", "/assets/FocoLogo.png"],
    research: "Combinamos desk research com pesquisa de campo para entender a realidade das microempresas de Recife. Na desk research, identificamos que o Indicador de Maturidade Digital (IMD) de pequenos negócios no Brasil está em média em 37 pontos (escala de 0 a 80) e que, segundo o blog iFood para Parceiros, não ser encontrado em buscas geográficas como \"perto de mim\" resulta em perda direta de fluxo de caixa. Já a pesquisa realizada pelo SEBRAE com a Fecomércio PE mostrou que o consumidor pernambucano jovem é fortemente influenciado por avaliações em redes sociais. Na pesquisa de campo, visitamos e entrevistamos 7 microempresas do Centro do Recife e um Gestor de Mercado Digital do SEBRAE para mapear dores, desejos, gambiarras e os produtos/serviços que os lojistas já utilizam no dia a dia.",
    researchInsights: [
      { title: "Baixa maturidade digital", detail: "O IMD médio de pequenos negócios no Brasil é de apenas 37 em uma escala de 0 a 80, evidenciando o tamanho da lacuna digital." },
      { title: "Ineficiência na atração de clientes", detail: "62,5% dos lojistas entrevistados não consideram sua atração de clientes satisfatória." },
      { title: "Barreira no letramento digital", detail: "50% dos lojistas apontam a falta de conhecimento técnico como o maior entrave para presença digital." },
      { title: "Dependência de gambiarras", detail: "Lojistas usam soluções improvisadas como status do WhatsApp como catálogo e posts genéricos de \"bom dia\" para tentar gerar engajamento." },
      { title: "Mercado em expansão, mas carente de apoio", detail: "Recife registrou 40 mil novas aberturas de microempresas em 2025, das quais um terço do estado ainda busca apoio para presença digital." },
    ],
    personas: [
      { name: "Dona Socorro", age: "N/A", role: "Persona Principal — Lojista", desc: "Dona de microempresa que decide o que postar de forma intuitiva, sem estratégia. Fica \"travada\" na legenda ao tentar divulgar seus produtos, recorre ao ChatGPT ou pede ajuda ao neto, e termina o dia com poucas vendas e a sensação de não saber o que está fazendo de errado com a loja." },
    ],
    designPrinciples: [
      { title: "Comandos de ação", desc: "A solução traduz métricas complexas em ações simples e diretas, sem exigir análise técnica do lojista." },
      { title: "Hashtags e legendas otimizadas", desc: "Prompts especializados já vêm pré-configurados com gatilhos de venda locais e linguagem do nicho." },
      { title: "Microlições diárias", desc: "Inspirado no modelo Duolingo, o Feed de Missões substitui menus complexos por uma única \"Missão do Dia\"." },
      { title: "Decisões simples automatizadas", desc: "A IA sugere o kit ideal unindo estoque parado a tendências de nicho, reduzindo o esforço cognitivo do lojista." },
      { title: "Central Integrada de Gestão", desc: "Interface limpa que integra todos os perfis digitais da empresa em um só lugar, evitando o uso excessivo de apps." },
    ],
    learnings: [
      "A falha das soluções existentes (SEBRAE, Canva, Shopee, Google Meu Negócio, Meta Business Suite) não é a falta de ferramentas, mas a ausência de direcionamento estratégico integrado.",
      "Existe uma diferença crucial entre resolver o 'fazer' (foco operacional) e resolver o 'saber' (Business Intelligence) — optamos pelo segundo como diferencial competitivo.",
      "Gambiarras como usar o status do WhatsApp como catálogo revelam necessidades reais que uma solução formal pode endereçar de forma mais eficiente.",
      "A vantagem competitiva está em um algoritmo proprietário de match de nicho, cruzando estoque físico com tendência digital, algo que nenhuma ferramenta genérica de mercado faz hoje.",
    ],
    sprints: [
      {
        label: "01. TEMÁTICA",
        title: "Definindo o Problema",
        subtitle: "Nesta etapa, delimitamos o problema de visibilidade digital de microempresas em Recife e embasamos a escolha do tema com desk research sobre maturidade digital e comportamento do consumidor.",
        sections: [
          { type: "text", title: "Visão Geral do Problema", text: "O consumidor mudou: decide no digital e compra no físico. O pequeno comércio de bairro do Recife ficou no meio do caminho — depende do movimento da rua e praticamente não aparece em perfis, catálogos ou buscas online.\n\nO efeito é imediato: estoque parado, clientes irregulares e faturamento que mal cobre os custos. E os obstáculos se retroalimentam — sem tempo nem verba para marketing, e com baixo letramento digital, o lojista não consegue reverter o quadro sozinho." },
          { type: "bullets", title: "Perguntas Norteadoras", items: [
            "Qual é o problema? A dificuldade de atrair e manter clientes do novo perfil de consumidor.",
            "Onde esse problema acontece? Pequenos comércios em bairros do Recife com baixa maturidade digital.",
            "Qual a natureza do problema? Dependência do movimento de rua e falta de presença online.",
            "Qual o impacto e urgência? Perda direta de vendas e estoque parado; alta urgência pelo comportamento do consumidor atual.",
            "Quais são os obstáculos? Tempo e verba limitados, e baixo letramento digital dos proprietários.",
          ]},
          { type: "cards", title: "Desk Research", cards: [
            { icon: "📉", title: "Perda de fluxo de caixa", desc: "\"Para um restaurante de bairro, não ser encontrado em buscas geográficas como 'perto de mim' ou 'no bairro' resulta em uma perda direta de fluxo de caixa.\" — Blog iFood para Parceiros" },
            { icon: "📊", title: "IMD de 37/80", desc: "O Indicador de Maturidade Digital (IMD) para pequenos negócios no Brasil situa-se em uma média de 37 pontos em uma escala de 0 a 80. — Dados Impulsiona SEBRAE" },
            { icon: "📱", title: "Influência das redes sociais", desc: "O comportamento do consumidor pernambucano jovem (18-29 anos) é fortemente influenciado por avaliações em redes sociais; 52,5% baseiam suas decisões de compra nessas interações. — SEBRAE/Fecomércio PE" },
          ]},
        ],
      },
      {
        label: "02. OPORTUNIDADES",
        title: "Ouvindo os Lojistas",
        subtitle: "Realizamos pesquisa de campo com microempresas do Centro do Recife e com um especialista do SEBRAE para entender dores, desejos e as soluções improvisadas que os lojistas já utilizam.",
        sections: [
          { type: "text", title: "Pesquisa de Campo", text: "Fizemos visitas e entrevistas com 7 microempresas do Centro do Recife, além de uma entrevista com um Gestor de Mercado Digital e Analista do SEBRAE, para levantar dores, desejos, os produtos e discursos que os lojistas já usam, as gambiarras que criam para contornar limitações, e os artefatos e processos disponíveis no mercado." },
          { type: "bullets", title: "Dores e Desejos", items: [
            "Dor: invisibilidade digital perante os clientes",
            "Dor: insegurança técnica para usar ferramentas digitais",
            "Dor: pouco retorno sobre o esforço investido em marketing",
            "Desejo: relevância e visibilidade nas buscas e redes",
            "Desejo: atração de novos clientes",
            "Desejo: conversão em vendas reais",
          ]},
          { type: "cards", title: "O que os lojistas já usam", cards: [
            { icon: "💬", title: "Produtos, Serviços e Discursos", desc: "Instagram, WhatsApp, Google Meu Negócio, sites como Wix e Shre.ink, além de contar a própria história por meio do boca a boca." },
            { icon: "🔧", title: "Gambiarras", desc: "Usar o status do WhatsApp como catálogo, posts prontos de \"bom dia\" para engajamento genérico e boca a boca em sites de geolocalização de serviços." },
            { icon: "📦", title: "Artefatos e Processos", desc: "Estratégias de postagem de conteúdo, uso de marketplaces como Amazon e Mercado Livre e outras plataformas de e-commerce." },
          ]},
          { type: "metrics", title: "Principais Problemas", metrics: [
            { value: "62,5%", label: "Não consideram sua atração de clientes satisfatória", sub: "" },
            { value: "50%", label: "Apontam falta de conhecimento técnico", sub: "maior entrave no letramento digital" },
            { value: "40 mil", label: "Novas aberturas de microempresas em Recife (2025)", sub: "um terço do estado ainda busca apoio digital" },
          ]},
          { type: "text", title: "Impacto no Mercado", text: "Recife abriu 40 mil microempresas em 2025 — e um terço das empresas do estado ainda busca apoio para existir no digital. É um mercado grande e mal atendido.\n\nDois problemas concentram o impacto: a ineficiência na atração de clientes e a barreira do letramento digital. Juntos, produzem estoque parado, queda de faturamento e presença digital baixa ou nula." },
        ],
      },
      {
        label: "03. SIMILARES",
        title: "Analisando o Mercado",
        subtitle: "Comparamos soluções existentes — de marketplaces a apps de aprendizado — para entender quais valores entregam e onde ainda deixam lacunas para microempresários.",
        sections: [
          { type: "cards", title: "Benchmarking", cards: [
            { icon: "🛍️", title: "Shopee", desc: "Oferece o fluxo diversificado e constante da própria plataforma para aumentar a atração de clientes." },
            { icon: "📍", title: "Google Meu Negócio", desc: "Oferece maior alcance por meio de geolocalização de serviços, como a função \"perto de mim\"." },
            { icon: "🤝", title: "SEBRAE Consultorias", desc: "Têm acompanhamento humano, cursos e ferramentas para superar a barreira de letramento digital e dá independência e confiança." },
            { icon: "🎨", title: "Canva", desc: "Baixa curva de aprendizado com baixa demanda de tempo e fácil personalização." },
            { icon: "🦉", title: "Duolingo", desc: "Criação de hábitos e engajamento e realização de tarefas diárias para guiar o usuário na curva de aprendizado." },
            { icon: "📢", title: "Meta Business Suite", desc: "Têm grande alcance visual e segmentação do público (estratégia)." },
          ]},
          { type: "table", title: "Funcionalidades x Valores Entregues x Valores Não Entregues", tableHeaders: ["Funcionalidades (Features)", "Valores Entregues", "Valores Não Entregues"], tableRows: [
            ["Tráfego imbutido, avaliações de clientes, painel do vendedor e logística integrada", "Conversão Direta de Vendas", "Fidelidade do Cliente e Consolidação de Marca"],
            ["Templates prontos, IA Generativa e Kit de Marca", "Comunicação Visual Acessível", "Estratégia de Marca e Posicionamento no Mercado"],
            ["Microlições diárias, feedback imediato, trilhas personalizadas e revisão inteligente", "Capacitação Individual", "Direcionamento e Estratégia"],
            ["Mentorias e acompanhamentos, guias práticos, gestão de múltiplas contas, automação básica de respostas", "Direcionamento e Estratégia", "Autonomia e Capacitação Individual"],
            ["Perfil de empresa, avaliações dos clientes, botões de ação e insights de busca", "Confiança e Segurança", "Conversão Direta de Vendas e Engajamento"],
          ]},
        ],
      },
      {
        label: "04. OPORTUNIDADES (DIRECIONAMENTO)",
        title: "Escolhendo o Caminho Estratégico",
        subtitle: "Comparamos um direcionamento operacional com um direcionamento de Business Intelligence, definimos o mercado-alvo e mapeamos a jornada atual da persona Dona Socorro.",
        sections: [
          { type: "table", title: "Foco Operacional vs. Business Intelligence", tableHeaders: ["Critério", "Foco Operacional (Execução)", "Business Intelligence (Estratégia)"], tableRows: [
            ["Problema", "Falha no \"fazer\" — falta de tempo e domínio técnico", "Falha no \"saber\" — falta de análise e visão de mercado"],
            ["Gargalo", "Lojas \"invisíveis\" e processos manuais lentos", "Audiência existente que não gera venda"],
            ["Usuário", "Lojistas com baixo letramento", "Lojistas com presença digital estagnada"],
            ["Objetivo", "Eficiência — facilitar postagens e criação de vitrine", "Eficácia — entender o comportamento e o perfil do público"],
            ["Solução", "Ferramenta de auxílio na rotina e automação", "Dashboard de indicadores e mapeamento de público"],
          ]},
          { type: "cards", title: "Mercado-Alvo e Usuários", cards: [
            { icon: "📈", title: "Mercado-Alvo", desc: "Pernambuco tem um dos maiores volumes de microempresas do Nordeste, mas está \"aquém\" na transformação digital." },
            { icon: "🏪", title: "Cliente", desc: "Donos de microempresas com CNPJ." },
            { icon: "⚡", title: "Usuário Afoito", desc: "Lojista jovem ou gerente de lojas de nicho que já entende que o digital traz cliente, principalmente dos segmentos de moda e beleza." },
            { icon: "💰", title: "Relevância", desc: "56% das micro e pequenas empresas (MPEs) investiram pelo menos uma vez, durante 2024, em anúncios online, principalmente em redes sociais. (Dados SEBRAE)" },
          ]},
          { type: "text", title: "Onde Está a Falha nas Soluções Existentes?", text: "SEBRAE não resolve a sobrecarga operacional nem promove a capacitação individual. Canva não direciona nem orienta o posicionamento da marca e gera resultados genéricos. Shopee não gera fidelização do cliente e não há autonomia separada da plataforma. Google Meu Negócio não gera nova demanda nem relacionamento direto com o cliente. Meta Business Suite tem dependência de algoritmo instável e exige investimento constante em anúncios." },
          { type: "personas", title: "Jornada Atual — Dona Socorro", personas: [
            { name: "Dona Socorro", age: "Intuição → Produção → Postagem → Atendimento → Fechamento do Dia", role: "Emoção predominante: de Neutro a Frustrado", desc: "Olha as prateleiras e decide postar algo que acha bonitinho, sem estratégia. Fica \"travada\" na legenda e tenta usar o ChatGPT ou pede ajuda ao neto. Publica sem estratégia de horário e responde perguntas repetitivas no WhatsApp (\"Quanto custa?\", \"Onde fica?\"). Termina o dia com poucas vendas e a sensação de não saber o que está fazendo de errado com a loja. Frustrações: marketing sem direcionamento, sensação de incapacidade, poucas vendas e sensação de invisibilidade perante clientes." },
          ]},
        ],
      },
      {
        label: "05-06. PROPOSTA",
        title: "Construindo a Solução",
        subtitle: "Aplicamos a matriz Eliminar-Reduzir-Aumentar-Criar (Blue Ocean Strategy), redesenhamos a jornada da persona com a nova solução e estruturamos o modelo de negócio no Business Lean Canvas.",
        sections: [
          { type: "text", title: "Blue Ocean Strategy — Matriz ERAC", text: "Comparamos nossa proposta com Redes Sociais, Marketplaces e ERPs em quatro eixos. Eliminamos a dependência de especialistas/treinamento e o custo de implantação. Reduzimos o tempo de configuração e a integração com informações digitais da loja. Aumentamos a clareza dos insights e informações para lojistas e a orientação de como postar. Criamos dashboards e dados com direcionamento e recomendações automáticas integradas com IA — o diferencial de mais alto valor da proposta." },
          { type: "personas", title: "Jornada com a Solução — Dona Socorro (Depois)", personas: [
            { name: "Dona Socorro — Depois", age: "Insight (IA) → Alinhamento → Postagem → Atendimento → Fechamento do Dia", role: "Emoção predominante: Muito Feliz", desc: "Recebe notificação: \"Nicho de planners está em alta; use seus adesivos de luxo\". A IA sugere o kit ideal unindo o caderno ao estoque parado. Ela aprova a sugestão de prompt para post da IA, com legenda e hashtags focadas no nicho de artesãs. Clientes chegam no WhatsApp já decididos e prontos para pagar. Ao fim do dia, vê o relatório simplificado de estoque que girou e o lucro que ficou na loja baseado nas vendas pelas redes sociais. Frustrações remanescentes: ainda não entende totalmente como o app escolhe os produtos e gostaria de tudo integrado em um mesmo aplicativo." },
          ]},
          { type: "table", title: "Business Lean Canvas", tableHeaders: ["Bloco", "Conteúdo"], tableRows: [
            ["Problema", "Sobrecarga de administrar todos os setores do negócio; baixa divulgação e atração de novos clientes; descontrole da organização financeira"],
            ["Alternativas Existentes", "Meta Business, Google Meu Negócio, SEBRAE Consultoria, carros de som, panfletos, WhatsApp"],
            ["Solução", "IA define a estratégia de nicho e fornece um guia de estilo (tom de voz, temas e referências visuais) baseado no estoque parado; traduz dados complexos em instruções de ação diária"],
            ["Proposta de Valor", "Copiloto estratégico que elimina a paralisia decisória do lojista, indicando exatamente quem atrair e como se comunicar"],
            ["Vantagem Injusta", "Algoritmo proprietário de match de nicho (estoque físico vs. tendência digital); parceria estratégica com SEBRAE como canal"],
            ["Segmento de Clientes", "Microempreendedores de até 45 anos, donos de microempresas em Recife com estagnação ou baixa presença digital; usuários: vendedores, gerentes e donos"],
            ["Early Adopters", "Microempresas próximas à UFPE que já entendem a importância do digital"],
            ["Métricas-Chave", "Taxa de adesão às recomendações; taxa de conversão de free para pago; crescimento de engajamento qualificado; retenção semanal de usuários ativos"],
            ["Canais", "Instagram, WhatsApp, Play Store, App Store, boca a boca entre lojistas, SEBRAE"],
            ["High Level Concept", "Duolingo + Mentor de Marketing Digital"],
            ["Estrutura de Custos", "Manutenção do app; hospedagem e infraestrutura em nuvem; equipe de desenvolvimento e suporte técnico; APIs e ferramentas de automação"],
            ["Fluxos de Receita", "Assinatura Premium mensal; Assinatura Pro mensal; Licenças B2B2C"],
          ]},
        ],
      },
      {
        label: "07. MVP — PITCH E FUNCIONALIDADES",
        title: "Do Conceito ao Produto",
        subtitle: "Definimos o pitch da solução, mapeamos o que o produto faz e não faz, detalhamos a oferta de valor e desenhamos o fluxograma inicial de cadastro e login.",
        sections: [
          { type: "quote", text: "\"Nossa solução, Foco, é um copiloto de Business Intelligence focado em orientação estratégica e posicionamento digital, para ajudar donos de microempresas a dominarem o seu nicho de mercado. Nós resolvemos o problema da paralisia decisória e do marketing sem estratégia, eliminando o desperdício de tempo com conteúdos genéricos que não movem o estoque.\"" },
          { type: "text", title: "Mínimo Necessário (ainda sujeito a revisão)", text: "IA simples a mediana com Processamento de Linguagem Natural (PLN) e Generativa; integração com redes sociais e canais digitais (Instagram, WhatsApp, Amazon); banco de dados de perfis empresariais armazenando nome, serviços, localização e contatos das microempresas; e mecanismo de descoberta (busca e/ou recomendação) para que clientes encontrem as empresas por categoria, localização ou interesse." },
          { type: "cards", title: "Impacto no Usuário", cards: [
            { icon: "⚡", title: "Comandos de Ação", desc: "Tradução de métricas em ações, hashtags e legendas otimizadas, microlições diárias e decisões simples automatizadas." },
            { icon: "📊", title: "Padrões de Comportamento", desc: "Detecção de oportunidades de venda, sugestão de cross-sell, integração de canais e análise de impacto real." },
            { icon: "🎨", title: "Personalização Visual", desc: "Personalização da plataforma baseada na identidade visual da marca/microempresa." },
            { icon: "📱", title: "Portabilidade", desc: "Portabilidade Mobile - Desktop." },
          ]},
          { type: "bullets", title: "O que o Foco FAZ", items: [
            "Gera hashtags, legendas etc. para otimização do conteúdo para os algoritmos",
            "Sugere ações e estratégias de marketing como um guia prático",
            "Personaliza o ambiente digital de acordo com a marca",
            "Identifica padrões de comportamento do público nas interações digitais",
            "Incentiva consistência de ações através de microlições diárias",
            "Integra o perfil digital (Instagram, WhatsApp, Marketplace)",
            "Automatiza ações simples de análise manual",
            "Detecta oportunidades de venda com base em demanda percebida",
            "Traduz métricas complexas (cliques, alcance) em avisos simples de \"o que fazer hoje\"",
            "Aponta quais ações trouxeram resultado real (não só engajamento vazio)",
          ]},
          { type: "bullets", title: "O que o Foco NÃO FAZ", items: [
            "Não gera conteúdo visual complexo (imagens, posts, vídeos etc.)",
            "Gerenciamento de estoque físico ou controle de almoxarifado",
            "Gestão de equipe ou operação interna da loja",
            "Análise aprofundada de margem de lucro ou precificação avançada",
            "Não obriga o usuário a configurar manualmente múltiplos parâmetros",
            "Não exige conhecimento técnico prévio para interpretação de dados",
            "Criação de campanhas complexas com múltiplas variáveis",
            "Controle financeiro, fluxo de caixa ou contabilidade",
          ]},
          { type: "cards", title: "Como a IA Sabe o que Gerar", cards: [
            { icon: "🔍", title: "Módulo de Input Simplificado", desc: "Formulário simples para identificar o Estoque Crítico — o sistema precisa saber o que está parado para sugerir a ação." },
            { icon: "🎯", title: "Prompts Especializados", desc: "Templates de legenda e anúncios pré-configurados que já incluem gatilhos de venda locais." },
            { icon: "👤", title: "Feed de Missões", desc: "Em vez de menus complexos, uma tela única com a \"Missão do Dia\"." },
            { icon: "📷", title: "Central Integrada de Gestão", desc: "Interface limpa e simples que integra os perfis de todo o perfil digital da empresa em um só lugar, evitando o uso excessivo de apps." },
          ]},
          { type: "text", title: "Fluxograma de Cadastro e Login", text: "O fluxo se inicia no app, passando por Configurações e Login. Caso o usuário já tenha conta, insere email e senha e é direcionado à busca de conta (encontrada ou em construção). Caso não tenha conta, segue para Cadastro, informando email, senha, nome e idade, localização da loja e quanto do estoque normalmente vende. Após o processamento das informações, o cadastro é finalizado e completo." },
        ],
      },
      {
        label: "08. IDENTIDADE VISUAL",
        title: "Construindo a Marca Foco",
        subtitle: "Definimos o nome e o conceito da marca a partir da combinação de dois significados, e estabelecemos a paleta de cores que representa a proposta de valor da solução.",
        sections: [
          { type: "text", title: "Conceito do Nome: Foco + Eco", text: "O nome da marca nasce da combinação de dois conceitos: Foco — a capacidade de concentrar pensamentos e ações em um único objetivo, ignorando distrações — e Eco — o rumor ou notícia que se espalha, representando a comunicação e o alcance que a solução gera para as microempresas." },
          { type: "text", title: "Paleta de Cores", text: "A paleta combina tons escuros e neutros (#101d24, #2f434b, #697778, #9da8a5, #e9f0ef) com tons vibrantes de roxo, azul e verde (#452254, #313c73, #588e79, #7de182, #effcef), equilibrando seriedade estratégica com energia e crescimento." },
        ],
      },
    ],
  },
<<<<<<< HEAD
   {
    id: "letterboxd-redesign",
    title: "Letterboxd",
    subtitle: "Análise Ergonômica do Aplicativo Letterboxd com Proposta de Redesign",
    desc: "Análise ergonômica do app Letterboxd (Android) e redesign das telas Inicial, Perfil e Filme, com base em Nielsen, Bastien & Scapin e ISO 9241-110.",
    tags: ["UX/UI", "Mobile", "Ergonomia", "Usability Testing", "Redesign"],
    category: "Mobile",
    color: "#00E054",
    brandColors: {
      primary: "#00E054",
      secondary: "#FF8000",
      accent: "#40BCF4",
    },
    emoji: "🎬",
    year: "2025",
    role: "UX Researcher & Product Designer",
    duration: "1 semestre (2025.1)",
    team: "2 pessoas",
    overview: "Pesquisa acadêmica (UFPE, Introdução à Ergonomia) que avaliou a versão Android do Letterboxd e propôs um redesign qualitativo, corrigindo incongruências com a versão Web e falhas de usabilidade.",
    problem: "O app é popular, mas cria atrito: interface só em inglês, menus escondidos, hierarquia confusa e ausência de feedback em ações críticas — barreiras que atingem sobretudo usuários novatos.",
    solution: "Com base em análise sincrônica (IMDb, Serializd, TV Time, Taste), questionário com 36 usuários e teste com 8 participantes, redesenhamos as telas Inicial, Perfil e Filme: interface em português, sem anúncios intrusivos, navegação inferior reorganizada, busca em destaque e hierarquia visual clara — preservando a identidade da marca.",
    process: [
      { step: "01", title: "Fundamentação Teórica", desc: "Levantamento das bases teóricas: critérios ergonômicos de Bastien & Scapin, heurísticas de usabilidade de Nielsen, norma ABNT ISO 9241-110 e metodologia projetual de Gui Bonsiepe.", icon: "📚" },
      { step: "02", title: "Ficha Técnica e Análise de Uso", desc: "Construção de ficha técnica do aplicativo e mapeamento sistemático das interações através do uso exploratório do app pelas pesquisadoras, com registro fotográfico dos problemas identificados.", icon: "🔍" },
      { step: "03", title: "Análise Sincrônica", desc: "Comparação ergonômica entre Letterboxd, IMDb, Serializd, TV Time e Taste, avaliando 5 tarefas principais segundo os 8 critérios de Bastien & Scapin, com notas ponderadas em escala Likert.", icon: "⚖️" },
      { step: "04", title: "Questionário", desc: "Aplicação de questionário online com 36 usuários da plataforma, investigando perfil sociodemográfico, hábitos de uso, satisfação e contato com outras plataformas.", icon: "📋" },
      { step: "05", title: "Teste de Usabilidade", desc: "Teste com 8 usuários iniciantes realizando 5 tarefas básicas, com cronometragem, gravação via Google Meet e entrevista pós-teste.", icon: "🧪" },
      { step: "06", title: "Redesign", desc: "Construção de personas, wireframes digitais no Figma das páginas Inicial, Perfil e Filme, com múltiplas alternativas testadas e versão final justificada com base nas heurísticas.", icon: "🎨" },
    ],
    metrics: [
      { value: "36", label: "Respondentes no questionário", sub: "usuários da plataforma" },
      { value: "8", label: "Participantes no teste de usabilidade", sub: "usuários iniciantes" },
      { value: "72,8%", label: "Nunca pensaram em abandonar o app", sub: "apesar das dificuldades relatadas" },
      { value: "50%", label: "Já sentiram dificuldade de uso", sub: "principalmente em tarefas básicas" },
    ],
    stakeholders: ["Usuários do Letterboxd (36 respondentes)", "Usuários iniciantes (8 participantes do teste)", "Profª. Laura Bezerra Martins (orientadora)", "Equipe de projeto (2 integrantes)"],
    methodologies: ["Heurísticas de Nielsen (1994)", "Critérios Ergonômicos de Bastien & Scapin (1993)", "Norma ABNT ISO 9241-110", "Metodologia Projetual de Gui Bonsiepe", "Escala de Likert", "Análise Sincrônica Comparativa", "Teste de Usabilidade Moderado", "Questionário Google Forms"],
    featuredImage: "/assets/LetterboxdPerfilFinal.png",
    gallery: ["/assets/LetterboxdTelaInicial.png", "/assets/LetterboxdPaginaFilme.png"],
    research: "Três frentes complementares: análise sincrônica com 4 concorrentes, questionário com 36 usuários e teste de usabilidade moderado com 8 iniciantes em 5 tarefas básicas.",
    researchInsights: [
      { title: "Barreira de idioma", detail: "App inteiramente em inglês — barreira de acessibilidade para o público brasileiro." },
      { title: "Baixa orientação ao usuário", detail: "Sem tutorial inicial; nota 2 de 5 em Orientação do Usuário, a pior entre os critérios." },
      { title: "Menus ocultos", detail: "Perfil e listas ficam fora da tela inicial, atrás de uma aba lateral pouco intuitiva." },
      { title: "Desorientação generalizada", detail: "8 de 8 participantes se sentiram perdidos em algum momento do uso." },
      { title: "Dificuldade em editar perfil", detail: "Tarefa mais crítica: 2 desistências e redirecionamento inseguro para o site externo." },
    ],
    personas: [
      { name: "Ana Clara", age: "22 anos", role: "A cinéfila", desc: "Estudante de Publicidade. Avalia e resenha filmes fora do circuito comercial e quer compartilhar suas resenhas em outras redes." },
      { name: "João Paulo", age: "17 anos", role: "O preservador de memórias", desc: "Usa o app como arquivo pessoal: listas temáticas, registro da trajetória audiovisual e perfil personalizado." },
    ],
    designPrinciples: [
      { title: "Consistência e padrões", desc: "Unificação da navegação e dos padrões visuais entre as páginas Inicial, Perfil e Filme, evitando fluxos divergentes como o redirecionamento ao navegador." },
      { title: "Visibilidade do status do sistema", desc: "Estatísticas do perfil, classificação indicativa dos filmes e status de login foram reposicionados em áreas de maior destaque." },
      { title: "Reconhecimento em vez de memorização", desc: "Barra de navegação inferior fixa com acesso direto às principais seções, substituindo o menu lateral oculto." },
      { title: "Redução da carga cognitiva", desc: "Remoção de anúncios intrusivos, simplificação do gráfico de nota média e agrupamento de ações relacionadas ao perfil na mesma tela." },
      { title: "Compatibilidade com o usuário", desc: "Tradução completa da interface para português, incluindo pôsteres e mensagens do sistema." },
    ],
    learnings: [
      "Minimalismo estético não garante usabilidade — no Letterboxd, ele compromete a clareza informacional.",
      "Testes com usuários revelam atritos que a análise heurística sozinha não captura.",
      "Barreiras linguísticas convivem com alta retenção, mas limitam a experiência.",
      "Critérios ergonômicos consolidados transformam percepções subjetivas em decisões de redesign defensáveis.",
    ],
    sprints: [
      {
        label: "01. FUNDAMENTAÇÃO TEÓRICA",
        title: "Bases da Análise Ergonômica",
        subtitle: "Levantamento teórico sobre ergonomia de interfaces digitais, heurísticas de usabilidade e normas técnicas que embasaram toda a análise e o redesign do aplicativo.",
        sections: [
          { type: "text", title: "Introdução", text: "O Letterboxd é uma das principais redes sociais voltadas ao cinema, mas sua versão Android apresenta desafios ergonômicos claros em navegabilidade, acessibilidade e clareza das informações." },
          { type: "bullets", title: "Objetivos Específicos", items: [
            "Avaliar a interface atual sob os princípios da ergonomia em interfaces humano-computador",
            "Identificar pontos de atrito na navegação, organização e apresentação de conteúdo",
            "Desenvolver uma proposta visual e funcional que otimize a experiência do usuário",
            "Justificar as decisões do redesign com base em boas práticas de UX/UI",
          ]},
          { type: "cards", title: "Bases Teóricas Utilizadas", cards: [
            { icon: "📐", title: "Bastien & Scapin (1993)", desc: "8 critérios ergonômicos: orientação, carga de trabalho, controle explícito, adaptabilidade, gerenciamento de erros, consistência, significado dos códigos e compatibilidade." },
            { icon: "🧭", title: "Heurísticas de Nielsen (1994)", desc: "10 princípios gerais de usabilidade, usados para identificar falhas comuns na interface e orientar o redesign." },
            { icon: "📏", title: "ABNT ISO 9241-110", desc: "Norma que define requisitos ergonômicos para sistemas interativos, usada para validar o alinhamento das propostas de melhoria." },
            { icon: "🛠️", title: "Metodologia de Gui Bonsiepe", desc: "Estruturação do processo projetual em fases: problematização, análise, definição, geração de alternativas e avaliação." },
          ]},
        ],
      },
      {
        label: "02. METODOLOGIA",
        title: "Diagnóstico do Aplicativo",
        subtitle: "Construção de uma ficha técnica do Letterboxd e análise sistemática de uso, mapeando funcionalidades, navegação e principais problemas ergonômicos identificados pelas pesquisadoras.",
        sections: [
          { type: "text", title: "Ficha Técnica", text: "A ficha técnica do app cobriu desde dados objetivos até critérios subjetivos (estética, funcionalidade, valor social). O diagnóstico central: desequilíbrio entre forma e função — o minimalismo visual custa clareza e fluidez de navegação." },
          { type: "table", title: "Ficha Técnica do Aplicativo (resumo)", tableHeaders: ["Critério", "Avaliação"], tableRows: [
            ["Funcionalidade", "Insatisfatória — interface pouco intuitiva dificulta a navegação"],
            ["Acabamento", "Tema padrão Android, sem animações ou transições complexas"],
            ["Estética", "Minimalismo exacerbado, carece de recursos visuais claros"],
            ["Aceitação", "Nota 4,2 na Play Store, mas com reclamações de idioma e contexto"],
            ["Ruído", "Propagandas interrompem a navegação geral entre telas"],
          ]},
          { type: "text", title: "Análise em Relação ao Uso", text: "Mapeamos o app sistematicamente, com capturas documentando cada problema: idioma só em inglês, menus ocultos, dois caminhos distintos de pesquisa, fluxo redundante de resenha, ausência de classificação indicativa e baixa legibilidade na página de atores." },
          { type: "bullets", title: "Principais Problemas Identificados", items: [
            "Aplicativo inteiramente em inglês, sem opção de tradução",
            "Menu de perfil e 'Minhas Listas' não estão na tela inicial",
            "Dois caminhos de pesquisa com a mesma nomenclatura, mas funções diferentes",
            "Fluxo de publicação de resenha pouco intuitivo, sem botão de postagem visível",
            "Ausência de classificação indicativa e avisos de conteúdo sensível",
            "Impossibilidade de salvar listas criadas por outros usuários",
            "Inconsistência visual entre as abas 'Bio' e 'Actor' da página de elenco",
          ]},
        ],
      },
      {
        label: "03. ANÁLISE SINCRÔNICA",
        title: "Comparando com a Concorrência",
        subtitle: "Avaliação ergonômica comparativa entre Letterboxd, IMDb, Serializd, TV Time e Taste, com base nos 8 critérios de Bastien & Scapin e em uma escala Likert ponderada.",
        sections: [
          { type: "text", title: "Protocolo de Análise", text: "Cinco tarefas principais avaliadas em cada app segundo os critérios de Bastien & Scapin, considerando número de cliques, alternativas de acesso, feedback e resposta a erros." },
          { type: "table", title: "Resultado da Análise Sincrônica (médias ponderadas)", tableHeaders: ["Aplicativo", "Tipo", "Média Final"], tableRows: [
            ["IMDb", "Filmes e Séries", "4,0"],
            ["TV Time", "Filmes", "4,0"],
            ["Serializd", "Séries", "3,5"],
            ["Letterboxd", "Filmes", "3,3"],
            ["Taste", "Filmes e Séries", "3,0"],
          ]},
          { type: "text", title: "Discussão dos Resultados", text: "IMDb e TV Time lideraram por equilibrar orientação, controle explícito e adaptabilidade. O Letterboxd perdeu pontos em compatibilidade linguística e carga de trabalho, apesar da boa personalização." },
          { type: "bullets", title: "Comparativo com o Letterboxd", items: [
            "IMDb: melhores requisitos de senha, visualização de senha e mensagens de erro destacadas",
            "Serializd: possui tutorial detalhado, ausente no Letterboxd para usuários logados",
            "TV Time: totalmente em português, com botão de postagem visível na mesma tela da resenha",
            "Taste: personalização inicial por preferências, mas também restrito ao inglês",
          ]},
        ],
      },
      {
        label: "04. QUESTIONÁRIO",
        title: "Ouvindo os Usuários",
        subtitle: "Questionário online com 36 usuários da plataforma, investigando perfil sociodemográfico, hábitos de uso, satisfação e contato com aplicativos concorrentes.",
        sections: [
          { type: "metrics", title: "Perfil dos Respondentes", metrics: [
            { value: "36", label: "Respondentes", sub: "usuários do Letterboxd" },
            { value: "86,1%", label: "Entre 18 e 24 anos", sub: "público-alvo da plataforma" },
            { value: "61,1%", label: "Ensino Superior", sub: "cursando ou concluído" },
            { value: "50%", label: "Mulheres cisgênero", sub: "38,9% homens cis, 8,3% gênero neutro" },
          ]},
          { type: "bullets", title: "Hábitos de Uso", items: [
            "30,6% usam o app há mais de 2 anos; retenção alta mesmo com problemas de acessibilidade",
            "55,6% usam apenas quando têm interesse pontual em assistir a um filme",
            "86,1% usam o app principalmente para avaliar filmes; 61,1% para guardar memórias",
            "83,3% acessam pelo celular, majoritariamente por praticidade e falta de computador",
            "83,3% usam a função de avaliar filmes; apenas 2,8% leem o jornal/notícias do app",
          ]},
          { type: "text", title: "Satisfação com a Plataforma", text: "72,8% nunca pensaram em abandonar o app e 91,7% o recomendariam — mas 69% ficaram entre 'Neutro' e 'Satisfeito' e 50% já enfrentaram dificuldades de uso (25% de forma persistente). Alta retenção não significa boa experiência." },
          { type: "bullets", title: "Contato com Concorrentes", items: [
            "52,8% conhecem outros aplicativos similares, mas 66,9% não possuem conta em nenhum deles",
            "Entre os que usam outras plataformas: 44,4% usam Serializd e 38,9% usam TV Time",
            "Preferência por concorrentes com foco em séries ou escopo mais amplo (filmes + séries)",
          ]},
        ],
      },
      {
        label: "05. TESTE DE USABILIDADE",
        title: "Observando o Uso Real",
        subtitle: "Teste moderado com 8 usuários iniciantes, executando 5 tarefas básicas cronometradas, seguido de entrevista sobre a experiência.",
        sections: [
          { type: "text", title: "Protocolo do Teste", text: "Sessões de 20 a 30 minutos via Google Meet com gravação de tela. Cada usuário executou 5 tarefas: encontrar o gênero Comédia, buscar um filme, avaliar e resenhar, editar o perfil e criar uma lista." },
          { type: "bullets", title: "Tarefas Mais Problemáticas", items: [
            "Tarefa 4 (editar perfil): 2 desistências, 1 bug reportado e forte insegurança com o redirecionamento ao site externo",
            "Tarefa 1 (encontrar gênero Comédia): tempos elevados e 1 desistência por dificuldade de localização",
            "Tarefa 3 (avaliar e resenhar): todos os usuários relataram confusão pela ausência de um botão claro de postagem",
          ]},
          { type: "text", title: "Resultados da Entrevista", text: "A maioria classificou o primeiro uso como difícil ou muito difícil e todos se sentiram perdidos em algum momento. Metade teve dificuldade em identificar botões e atalhos. A personalização do perfil foi o desejo mais recorrente — mas sem disposição a pagar pelos planos PRO/PATRON. Apenas 2 de 8 voltariam a usar o app." },
          { type: "table", title: "Síntese da Entrevista Pós-Teste", tableHeaders: ["Aspecto", "Resultado"], tableRows: [
            ["Dificuldade no primeiro uso", "Maioria classificou como difícil ou muito difícil"],
            ["Sensação de desorientação", "100% dos participantes (8 de 8)"],
            ["Dificuldade com botões/atalhos", "50% dos participantes"],
            ["Usaria o app novamente", "Apenas 25% (2 de 8)"],
          ]},
        ],
      },
      {
        label: "06. REDESIGN",
        title: "Da Análise à Proposta Visual",
        subtitle: "Construção de personas, definição de requisitos de usabilidade e prototipagem no Figma das páginas Inicial, Perfil e Filme, testando alternativas antes da versão final.",
        sections: [
          { type: "personas", title: "Personas do Projeto", personas: [
            { name: "Ana Clara", age: "22 anos", role: "A cinéfila", desc: "Estudante de Publicidade. Avalia e resenha filmes fora do circuito comercial e quer compartilhar suas resenhas em outras redes." },
            { name: "João Paulo", age: "17 anos", role: "O preservador de memórias", desc: "Usa o app como arquivo pessoal: listas temáticas, registro da trajetória audiovisual e perfil personalizado." },
          ]},
          { type: "table", title: "Requisitos de Usabilidade do Redesign", tableHeaders: ["Requisito", "Relevância (1-5)"], tableRows: [
            ["Praticidade", "5"],
            ["Ergonomia", "5"],
            ["Conveniência", "4"],
            ["Percepção", "4"],
            ["Segurança", "3"],
          ]},
          { type: "text", title: "Página Inicial", text: "Barra inferior com acesso direto às seções principais no lugar do menu lateral oculto, busca fixa no topo, perfil no cabeçalho e uma seção de atividades de amigos concentrando as interações sociais." },
          { type: "image", image: "/assets/LetterboxdTelaInicial.png", imageCaption: "Página Inicial final do redesign" },
          { type: "text", title: "Página de Perfil", text: "Entre quatro alternativas, venceu a versão com abas minimalistas (Filmes, Resenhas, Listas, Diário), favoritos e atividade recente em primeiro plano. Edição de foto e configurações passaram a acontecer na própria página, eliminando o redirecionamento ao navegador — maior ponto de atrito do teste." },
          { type: "image", image: "/assets/LetterboxdPerfilFinal.png", imageCaption: "Página de Perfil final do redesign" },
          { type: "text", title: "Página do Filme", text: "Classificação indicativa e avisos de conteúdo ganharam destaque; o gráfico de notas deu lugar a um valor único; avaliar ficou acessível por botão direto e por atalho na barra de navegação." },
          { type: "image", image: "/assets/LetterboxdPaginaFilme.png", imageCaption: "Página do Filme final do redesign" },
          { type: "cards", title: "Principais Entregas do Redesign", cards: [
            { icon: "🌐", title: "Tradução Completa", desc: "Interface e pôsteres totalmente traduzidos para o português, endereçando a principal barreira de acessibilidade identificada." },
            { icon: "🚫", title: "Remoção de Anúncios", desc: "Eliminação de propagandas intrusivas que interrompiam a navegação entre listas e telas de filme." },
            { icon: "🧭", title: "Navegação Reorganizada", desc: "Barra inferior fixa com acesso direto às seções essenciais, substituindo o menu lateral oculto." },
            { icon: "🎨", title: "Identidade Preservada", desc: "Paleta de cores original mantida (verde, laranja e azul do Letterboxd) para garantir familiaridade e reduzir a curva de reaprendizado." },
          ]},
          { type: "quote", text: "\"O redesign proposto buscou responder a essas questões por meio de soluções fundamentadas nas heurísticas de Nielsen, nos critérios ergonômicos de Bastien & Scapin e na norma ABNT ISO 9241-110.\"" },
        ],
      },
    ],
  },
{
    id: "Redesign Craigslist",
    title: "Redesign Craigslist",
    subtitle: "Intervenção ergonômica no site de classificados mais icônico da internet, com base em Moraes & Mont'Alvão e nas heurísticas de Nielsen.",
    desc: "Redesign fundamentado em pesquisa ergonômica — análises diacrônica e sincrônica, testes de usabilidade e validação com usuários — para modernizar a plataforma sem perder sua essência.",
    tags: ["Ergonomia", "UX Research", "Usabilidade", "Figma", "Redesign"],
    category: "Web",
    color: "#7A2486",
    emoji: "📌",
    year: "2025",
    role: "UX Designer & Pesquisadora",
    duration: "4 meses",
    team: "3 pessoas",
    overview: "No ar desde 1995, o Craigslist é uma das plataformas de classificados mais longevas — e das que menos evoluíram. Na disciplina de Ergonomia do Produto (UFPE), aplicamos a metodologia de Moraes & Mont'Alvão para diagnosticar falhas estruturais e propor um redesign adaptado também ao contexto brasileiro.",
    problem: "Como modernizar uma plataforma de quase 30 anos — hierarquia visual fraca, inconsistência entre páginas, tradução incompleta, sem feedback do sistema e com barreiras de acessibilidade — sem descaracterizar sua essência funcional?",
    solution: "Reformulação orientada por critérios ergonômicos: identidade visual padronizada, categorias hierarquizadas, feedback explícito nos fluxos críticos, perfis de vendedor confiáveis, chat interno, conformidade com WCAG e português completo — validados em duas rodadas de testes.",
    process: [
      { step: "01", title: "Apreciação Ergonômica", desc: "Ordenação hierárquica do sistema, fluxogramas ação-decisão e tabela função-informação-ação para mapear o SHTM.", icon: "🔬" },
      { step: "02", title: "Teste de Usabilidade Inicial", desc: "Sessões com usuários reais para identificar barreiras nos fluxos de criação de anúncio e busca.", icon: "👥" },
      { step: "03", title: "Diagnose Ergonômica", desc: "Análises diacrônica (1998–2024 via Wayback Machine), sincrônica e checklist heurístico.", icon: "📊" },
      { step: "04", title: "Projeção Ergonômica", desc: "Fluxograma reformulado, protótipos de baixa e alta fidelidade da nova identidade e fluxos.", icon: "✏️" },
      { step: "05", title: "Validação", desc: "Segunda rodada de testes de usabilidade comparando o redesign com a versão original.", icon: "✅" },
      { step: "06", title: "Detalhamento e Otimização", desc: "Refinamentos baseados no feedback dos usuários e mapeamento de otimizações futuras.", icon: "🛠️" },
    ],
    metrics: [
      { value: "27 anos", label: "De evolução analisada", sub: "diacrônica via Wayback Machine" },
      { value: "3 eixos", label: "Problemas categorizados", sub: "interacionais, informacionais e de acessibilidade" },
      { value: "WCAG", label: "Diretrizes adotadas", sub: "contraste, escala de fonte, navegação por teclado" },
      { value: "2 rodadas", label: "De testes com usuários", sub: "antes e depois do redesign" },
    ],
    stakeholders: ["Usuários compradores e vendedores", "Profª. Laura Bezerra Martins (orientação)", "Equipe de pesquisa (3 designers)", "Comunidade Craigslist (Reddit, Twitter, YouTube)"],
    methodologies: ["Moraes & Mont'Alvão (1998)", "Critérios de Bastien & Scapin", "Heurísticas de Nielsen", "Lei de Jakob", "Análise Diacrônica", "Análise Sincrônica", "Checklist Ergonômico", "Testes de Usabilidade", "WCAG"],
    gallery: ["#7A2486", "#A393FE", "#C485FB", "#F6E8FF", "#7A2486", "#A393FE"],
    research: "Observação direta do sistema, análise documental do histórico da plataforma (1998–2024) via Wayback Machine, escuta em comunidades online (Reddit, Twitter, YouTube) e dois ciclos de testes de usabilidade — antes e depois do redesign.",
    researchInsights: [
      { title: "Inconsistência entre páginas", detail: "Botões, links e textos mudam de formatação entre seções, violando Homogeneidade/Coerência." },
      { title: "Hierarquia visual fraca", detail: "Homepage carregada e ações importantes 'escondidas' forçam navegação por tentativa e erro." },
      { title: "Tradução incompleta", detail: "Fóruns, ajuda e etapas do fluxo de postagem seguem em inglês, fragmentando a experiência." },
      { title: "Baixa autonomia para 45+", detail: "Usuários acima de 45 anos levaram ~4 minutos por ação simples, sem orientação contextual." },
    ],
    personas: [
      { name: "Marcos", age: "52 anos", role: "Persona Principal", desc: "Comerciante que vende itens usados. Abandona tarefas quando o sistema não dá feedback claro de progresso." },
      { name: "Júlia", age: "28 anos", role: "Compradora ativa", desc: "Busca imóveis e produtos de segunda mão. Espera filtros eficientes e contato seguro com vendedores." },
      { name: "Roberto", age: "47 anos", role: "Anunciante recorrente", desc: "Publica vagas e serviços. Precisa de fluxos consistentes, perfis confiáveis e proteção contra golpes." },
    ],
    designPrinciples: [
      { title: "Consistência visual", desc: "Padronização completa de cores, tipografia, espaçamentos e componentes em todas as páginas — atendendo ao critério de Homogeneidade/Coerência de Bastien & Scapin." },
      { title: "Visibilidade do status", desc: "Feedback explícito em todas as etapas críticas (formulários, busca, navegação) por meio de barras de progresso, microtextos e alertas posicionados ao lado dos campos." },
      { title: "Reconhecimento sobre memorização", desc: "Categorias hierarquizadas, ícones explícitos com labels e padrões de interação alinhados à Lei de Jakob, reduzindo a carga cognitiva." },
      { title: "Acessibilidade incorporada", desc: "Conformidade com WCAG: contraste adequado, escalabilidade de fontes, navegação por teclado e localização linguística completa em português." },
    ],
    learnings: [
      "Modernizar um sistema legado exige equilíbrio: preservar o vínculo afetivo dos usuários com a marca enquanto se introduzem padrões contemporâneos de UX/UI.",
      "Ergonomia digital não é só estética — combinar critérios de Bastien & Scapin com as heurísticas de Nielsen oferece uma base de avaliação muito mais robusta do que cada framework isoladamente.",
      "A análise diacrônica (Wayback Machine) revelou padrões de estagnação invisíveis em testes pontuais: o Craigslist quase não evoluiu visualmente em 27 anos.",
      "Validar com usuários reais antes e depois do redesign foi essencial para confirmar que as mudanças não eram apenas 'mais bonitas', mas mensuravelmente mais usáveis.",
    ],
    sprints: [
      {
        label: "01. APRECIAÇÃO ERGONÔMICA",
        title: "Diagnosticando o Sistema",
        subtitle: "Aplicação da metodologia de Moraes & Mont'Alvão para situar o Craigslist em seu macrocontexto e mapear seus subsistemas.",
        sections: [
          { type: "text", title: "Sistema Humano-Tarefa-Máquina (SHTM)", text: "O Craigslist foi caracterizado como um sistema aberto inserido em supra-sistemas amplos (Internet global, economia digital, mercado C2C) e administrado pela Craigslist Inc. Internamente, o sistema se decompõe em subsistemas funcionais: motor de busca, sistema de anúncios (categorização e formulário de criação) e subsistema de criação/manutenção de contas. Essa ordenação hierárquica permitiu identificar a origem de disfunções com precisão." },
          { type: "bullets", title: "Problemas Identificados Inicialmente", items: [
            "Inconsistências visuais entre páginas — botões, links e textos com formatação variável",
            "Falhas de controle e liberdade do usuário — etapas pouco claras na criação de anúncios",
            "Minimalismo mal planejado — hierarquia visual fraca e organização pouco intuitiva",
            "Acessibilidade incompleta e baixa confiabilidade do sistema de login (apenas e-mail)",
          ]},
          { type: "cards", title: "Ficha Técnica do Objeto", cards: [
            { icon: "🌐", title: "Plataforma", desc: "Web — lançado em 1995 por Craig Newmark, em inglês como idioma principal." },
            { icon: "🇺🇸", title: "Público", desc: "Predominantemente estadunidense, jovens adultos e adultos em contextos de compra, venda e serviços." },
            { icon: "💰", title: "Modelo", desc: "Gratuito em sua maioria, com anúncios pagos em áreas de alta demanda." },
          ]},
        ],
      },
      {
        label: "02. TESTE DE USABILIDADE",
        title: "Ouvindo Usuários Reais",
        subtitle: "Sessões controladas para identificar barreiras concretas nos fluxos de criação de anúncio e busca.",
        sections: [
          { type: "text", title: "Protocolo de Teste", text: "O teste foi conduzido com participantes de diferentes faixas etárias e níveis de familiaridade com a plataforma. Cada participante executou tarefas-chave (criar uma conta, publicar um anúncio, buscar produtos por categoria) enquanto o pesquisador registrava tempo, cliques, hesitações e desistências." },
          { type: "bullets", title: "Principais Achados", items: [
            "Dois participantes desistiram de concluir tarefas específicas por frustração com a inconsistência do sistema",
            "Usuários acima de 45 anos levaram em média 4 minutos por ação considerada simples",
            "Participantes não conseguiam identificar se estavam avançando corretamente no fluxo de criação de anúncio",
            "Tradução incompleta forçou usuários brasileiros a alternar entre idiomas, interrompendo o fluxo natural",
          ]},
          { type: "quote", text: "\"Parecia que o site pedia para a gente adivinhar o próximo passo.\" — Relato recorrente entre os participantes do teste" },
        ],
      },
      {
        label: "03. PROBLEMATIZAÇÃO",
        title: "Categorizando as Falhas",
        subtitle: "Sistematização dos problemas em três eixos: interacionais, informacionais e de acessibilidade.",
        sections: [
          { type: "cards", title: "Três Eixos de Problemas", cards: [
            { icon: "🔁", title: "Interacionais", desc: "Inconsistência entre páginas, ausência de feedback adequado e falta de padrões reconhecíveis (violação da Lei de Jakob)." },
            { icon: "📰", title: "Informacionais", desc: "Hierarquia visual fraca, alta carga cognitiva na leitura e ausência de orientações claras sobre as tarefas." },
            { icon: "♿", title: "Acessibilidade", desc: "Tradução incompleta, contraste mal planejado, falta de ajustes de fonte e baixo suporte para usuários 45+." },
          ]},
          { type: "bullets", title: "Heurísticas e Critérios Violados", items: [
            "Visibilidade do Status do Sistema (Nielsen, 1994) — sem indicadores de progresso em fluxos críticos",
            "Consistência e Padrões (Nielsen, 1994) — interfaces previsíveis quebradas entre páginas",
            "Condução e Controle Explícito (Bastien & Scapin, 1993) — usuário não consegue gerenciar seu progresso",
            "Homogeneidade/Coerência (Bastien & Scapin, 1993) — fragmentação linguística e visual",
          ]},
        ],
      },
      {
        label: "04. DIAGNOSE",
        title: "Análises Diacrônica e Sincrônica",
        subtitle: "Estudo da evolução da plataforma ao longo de 27 anos e comparação com concorrentes contemporâneos.",
        sections: [
          { type: "text", title: "Análise Diacrônica (1998–2024)", text: "Utilizando o Wayback Machine, mapeamos sete momentos-chave da evolução visual e funcional do Craigslist: 1998, 2000, 2004, 2006, 2010, 2016 e 2024. O resultado evidenciou estagnação significativa — a estrutura baseada em listas de links azuis sobre fundo branco permaneceu praticamente intacta por quase três décadas, contrastando com a evolução acelerada do design digital no mesmo período." },
          { type: "text", title: "Análise Sincrônica e Checklist", text: "Comparamos o Craigslist com plataformas contemporâneas equivalentes (OLX, Mercado Livre, Facebook Marketplace) e aplicamos um checklist ergonômico estruturado. A análise funcional confirmou que, embora todas as plataformas atendessem aos mesmos objetivos de classificados online, apenas o Craigslist mantinha uma estética e fluxos remanescentes da web dos anos 90." },
          { type: "quote", text: "\"O Craigslist permaneceu praticamente igual durante muitos anos, fazendo com que vários problemas estruturais se mantenham.\"" },
        ],
      },
      {
        label: "05. PROJEÇÃO",
        title: "Construindo o Redesign",
        subtitle: "Fluxogramas reformulados, protótipos de baixa e alta fidelidade da nova identidade e fluxos.",
        sections: [
          { type: "text", title: "Da Wireframe ao Hi-Fi", text: "A projeção começou pela reformulação dos fluxogramas — especialmente da área de Compras —, seguida por protótipos de baixa fidelidade que validaram a nova arquitetura de informação. Os protótipos de alta fidelidade abrangeram identidade visual completa, homepage, criação de conta e página de Compras, todos seguindo um sistema de design coerente." },
          { type: "cards", title: "Telas Redesenhadas", cards: [
            { icon: "🏠", title: "Homepage", desc: "Categorias hierarquizadas com ícones explícitos, busca em destaque e seções organizadas por relevância." },
            { icon: "👤", title: "Criar Conta", desc: "Fluxo simplificado com feedback em cada etapa e validação imediata dos campos." },
            { icon: "🛒", title: "Página de Compras", desc: "Filtros visuais, cards de anúncio padronizados e indicadores de confiança do vendedor." },
            { icon: "🎨", title: "Identidade Visual", desc: "Sistema completo de cores, tipografia e componentes — base para a padronização entre páginas." },
          ]},
        ],
      },
      {
        label: "06. VALIDAÇÃO E OTIMIZAÇÃO",
        title: "Refinando com Feedback",
        subtitle: "Segunda rodada de testes comparativos e melhorias incrementais baseadas nos achados.",
        sections: [
          { type: "text", title: "Otimizações Implementadas", text: "Após a validação, incorporamos otimizações estruturais: reorganização das categorias e hierarquia visual, melhoria de legibilidade com tipografia adequada, inclusão de indicadores de progresso, padronização de componentes e ajustes de acessibilidade dentro das diretrizes WCAG. Acrescentamos também perfil de vendedores com avaliações e um chat interno que substitui o antigo modelo de comunicação por e-mail." },
          { type: "bullets", title: "Refinamentos Pós-Feedback", items: [
            "Acesso facilitado à página de dúvidas no rodapé do site",
            "Feedback visual reforçado no botão principal do formulário de criação de anúncio",
            "Conexão mais explícita entre ícones da barra lateral e suas respectivas páginas",
            "Manutenção do site em português em todas as seções, eliminando alternância entre idiomas",
          ]},
          { type: "cards", title: "Otimizações Futuras Mapeadas", cards: [
            { icon: "♿", title: "Acessibilidade ampliada", desc: "Modo escuro, ajuste de fonte e espaçamento, compatibilidade plena com leitores de tela." },
            { icon: "📊", title: "Dashboard para vendedores", desc: "Métricas de visualizações, cliques e mensagens recebidas por anúncio." },
            { icon: "🧭", title: "Onboarding inicial", desc: "Guias rápidos e pop-ups explicativos para usuários iniciantes." },
            { icon: "🎯", title: "Recomendação inteligente", desc: "Sugestões baseadas em comportamento de navegação e categorias relacionadas." },
          ]},
          { type: "quote", text: "\"A maioria dos problemas não aparece isoladamente — eles se combinam e tornam a experiência ainda mais cansativa.\" — Reflexão final da pesquisa" },
        ],
      },
    ],
  },
  {
    id: "Filtro Aqualis",
    title: "Filtro Aqualis",
    subtitle: "Redesign com foco em engajamento e impacto social",
    desc: "Baseado na Biomimética, o Filtro Aqualis é um sistema de purificação de água inspirado na estrutura dos filtros naturais encontrados em manguezais. O design combina eficiência, sustentabilidade e estética orgânica para oferecer uma solução acessível e de baixo impacto ambiental para comunidades com acesso limitado à água potável.",
    tags: ["Research", "UX", "Testes A/B"],
    category: "Web",
    color: "#C7C19D",
    emoji: "🌿",
    year: "2023",
    role: "UX Researcher & Designer",
    duration: "5 meses",
    team: "2 pessoas",
    overview: "A plataforma tinha 8.000 cadastros mas apenas 12% de ativação — usuários se cadastravam e nunca realizavam uma ação voluntária. O gap entre intenção e ação era o principal desafio.",
    problem: "Como transformar visitantes que têm boa vontade mas pouco tempo em voluntários ativos e recorrentes — removendo fricções e criando motivadores intrínsecos na experiência digital?",
    solution: "Redesenhamos o fluxo de match entre voluntários e causas com algoritmo de compatibilidade, sistema de progresso gamificado e lembretes contextuais baseados na disponibilidade do usuário.",
    process: [
      { step: "01", title: "Research Qualitativo", desc: "30 entrevistas com voluntários ativos, inativos e nunca-ativados para entender barreiras reais.", icon: "🎙️" },
      { step: "02", title: "Análise de Funil", desc: "Mapeamento de drop-off com Hotjar e Google Analytics: 78% do abandono no step de escolha de causa.", icon: "📉" },
      { step: "03", title: "Ideação", desc: "How Might We + Crazy 8s com os stakeholders. 3 conceitos prototipados rapidamente.", icon: "✏️" },
      { step: "04", title: "Teste de Conceito", desc: "Testes de usabilidade com 15 usuários por conceito. Conceito 2 venceu com 87% de preferência.", icon: "🏆" },
      { step: "05", title: "Refinamento", desc: "2 rodadas de iteração baseadas nos feedbacks. Foco em clareza, confiança e momentum.", icon: "🔄" },
      { step: "06", title: "Lançamento", desc: "Roll-out gradual para 20% → 50% → 100% da base com monitoramento em tempo real.", icon: "🎯" },
    ],
    metrics: [
      { value: "+60%", label: "Engajamento geral", sub: "usuários ativos mensais" },
      { value: "12→31%", label: "Taxa de ativação", sub: "cadastro → primeira ação" },
      { value: "+3.2k", label: "Novos voluntários", sub: "ativos em 90 dias" },
      { value: "–44%", label: "Tempo para match", sub: "de 8min para 4.5min" },
    ],
    stakeholders: ["ONG Parceiras (12)", "Coordenadores de Voluntariado", "Time de Produto", "Investidores de Impacto", "Voluntários Beta"],
    methodologies: ["Research Qualitativo", "Funil de Conversão", "Testes A/B", "Gamification Design", "Behavioral Design", "Growth Design"],
    gallery: ["#7A2486", "#312F63", "#A393FE", "#F6E8FF", "#7A2486", "#312F63"],
    research: "Conduzimos 30 entrevistas em profundidade com três perfis de voluntários: ativos (participam regularmente), inativos (se cadastraram mas pararam) e nunca-ativados (se cadastraram e nunca realizaram nenhuma ação). Complementamos com análise de funil usando Hotjar e Google Analytics para identificar onde exatamente o abandono acontecia.",
    researchInsights: [
      { title: "78% de abandono na escolha", detail: "O step de escolha de causa concentrava a maior taxa de abandono — excesso de opções e falta de orientação travavam os usuários." },
      { title: "Barreira do tempo", detail: "A maioria dos inativos não parou por falta de vontade, mas por perceber que as oportunidades exigiam mais tempo do que tinham." },
      { title: "Falta de feedback", detail: "Voluntários ativos relataram que nunca recebiam retorno sobre o impacto de suas ações, reduzindo a motivação para continuar." },
      { title: "Confiança como fator", detail: "Muitos nunca-ativados não confiavam nas ONGs listadas — faltavam avaliações, depoimentos e transparência sobre como as doações eram usadas." },
    ],
    personas: [
      { name: "Beatriz", age: "26 anos", role: "Persona Principal", desc: "Profissional de marketing com pouco tempo livre. Quer fazer voluntariado mas se sente sobrecarregada pelas opções e não sabe por onde começar." },
      { name: "Renato", age: "34 anos", role: "Voluntário inativo", desc: "Se cadastrou com entusiasmo mas nunca encontrou uma causa que combinasse com suas habilidades e disponibilidade." },
      { name: "Coordenadora Vera", age: "48 anos", role: "ONG parceira", desc: "Precisa de voluntários comprometidos e recorrentes, não de cadastros que nunca se convertem em ação." },
    ],
    designPrinciples: [
      { title: "Match inteligente", desc: "Algoritmo de compatibilidade conecta voluntários a causas com base em habilidades, localização e disponibilidade de horário." },
      { title: "Momentum", desc: "Micro-interações e progresso gamificado mantêm o engajamento — cada pequena ação é celebrada e visível." },
      { title: "Confiança progressiva", desc: "Avaliações, depoimentos e métricas de impacto constroem confiança gradualmente, sem exigir um leap of faith inicial." },
      { title: "Lembretes contextuais", desc: "Notificações baseadas na disponibilidade declarada do usuário, não em horários arbitrários." },
    ],
    learnings: [
      "O gap entre intenção e ação é um problema de design, não de motivação — as pessoas querem ajudar, mas a fricção é grande demais.",
      "Gamification funciona quando reforça motivadores intrínsecos (propósito, progresso, pertencimento), não quando é superficial.",
      "Roll-out gradual (20% → 50% → 100%) permitiu identificar e corrigir problemas antes de impactar toda a base.",
      "Testes de conceito com protótipos rápidos economizaram semanas de desenvolvimento ao validar a direção antes de investir em código.",
    ],
    sprints: [
      {
        label: "01. PESQUISA QUALITATIVA",
        title: "Ouvindo Quem Quer Ajudar",
        subtitle: "30 entrevistas em profundidade com três perfis de voluntários para entender barreiras reais à ação.",
        sections: [
          { type: "text", title: "Três Perfis, Três Histórias", text: "Entrevistamos voluntários ativos (participam regularmente), inativos (pararam após cadastro) e nunca-ativados (nunca realizaram nenhuma ação). Cada perfil revelou barreiras diferentes — mas todos compartilhavam uma coisa: a vontade genuína de ajudar." },
          { type: "bullets", title: "Barreiras por Perfil", items: [
            "Ativos: falta de feedback sobre impacto reduzia motivação para continuar",
            "Inativos: oportunidades exigiam mais tempo do que tinham disponível",
            "Nunca-ativados: excesso de opções e falta de orientação travavam a primeira ação",
            "Todos: falta de confiança nas ONGs listadas — sem avaliações ou transparência",
          ]},
          { type: "quote", text: "\"Eu quero ajudar, mas quando abro o app e vejo 200 causas, eu travo. Não sei por onde começar.\" — Beatriz, 26 anos" },
          { type: "metrics", title: "Métricas da Pesquisa", metrics: [
            { value: "+60%", label: "Engajamento geral", sub: "usuários ativos mensais" },
            { value: "12→31%", label: "Taxa de ativação", sub: "cadastro → primeira ação" },
            { value: "+3.2k", label: "Novos voluntários", sub: "ativos em 90 dias" },
            { value: "–44%", label: "Tempo para match", sub: "de 8min para 4.5min" },
          ]},
        ],
      },
      {
        label: "02. ANÁLISE DE FUNIL",
        title: "Onde o Abandono Acontece",
        subtitle: "Mapeamento de drop-off com Hotjar e Google Analytics para identificar os gargalos do funil de conversão.",
        sections: [
          { type: "text", title: "O Funil Quebrado", text: "A análise de funil revelou que 78% do abandono acontecia no step de escolha de causa — o paradoxo da escolha em ação. Complementamos os dados quantitativos com gravações de sessões no Hotjar para entender o comportamento real dos usuários na tela de escolha." },
          { type: "bullets", title: "Dados do Funil", items: [
            "Cadastro → Perfil completo: 64% de conversão (ok)",
            "Perfil → Escolha de causa: apenas 22% de conversão (gargalo crítico)",
            "Escolha de causa → Primeira ação: 89% de conversão (ok após a escolha)",
            "Tempo médio na tela de escolha: 8 minutos (vs. 2 min em telas anteriores)",
          ]},
          { type: "cards", title: "Padrões Observados no Hotjar", cards: [
            { icon: "🔄", title: "Scroll infinito", desc: "Usuários rolavam a lista de causas várias vezes sem clicar — paralisados pela quantidade de opções." },
            { icon: "↩️", title: "Volta ao início", desc: "34% dos usuários voltavam ao topo da lista após rolar até o final — sinal claro de indecisão." },
            { icon: "❌", title: "Abandono silencioso", desc: "A maioria saía sem interagir com nenhuma causa — simplesmente fechavam o app." },
          ]},
          { type: "personas", title: "Personas do Projeto", personas: [
            { name: "Beatriz", age: "26 anos", role: "Persona Principal", desc: "Profissional de marketing com pouco tempo livre. Quer fazer voluntariado mas se sente sobrecarregada pelas opções e não sabe por onde começar." },
            { name: "Renato", age: "34 anos", role: "Voluntário inativo", desc: "Se cadastrou com entusiasmo mas nunca encontrou uma causa que combinasse com suas habilidades e disponibilidade." },
            { name: "Coordenadora Vera", age: "48 anos", role: "ONG parceira", desc: "Precisa de voluntários comprometidos e recorrentes, não de cadastros que nunca se convertem em ação." },
          ]},
        ],
      },
      {
        label: "03. IDEAÇÃO",
        title: "Gerando Soluções Criativas",
        subtitle: "How Might We + Crazy 8s com stakeholders para gerar conceitos que resolvam o paradoxo da escolha.",
        sections: [
          { type: "text", title: "Sessão de Ideação", text: "Reunimos o time de produto, coordenadores de voluntariado e representantes das ONGs parceiras para uma sessão de ideação estruturada. Usamos How Might We para reframing do problema e Crazy 8s para gerar soluções rapidamente." },
          { type: "cards", title: "3 Conceitos Prototipados", cards: [
            { icon: "🎯", title: "Match por quiz", desc: "5 perguntas rápidas para sugerir causas compatíveis com perfil, habilidades e disponibilidade." },
            { icon: "🎮", title: "Jornada gamificada", desc: "Progresso visual com badges, streaks e impacto acumulado para manter engajamento." },
            { icon: "👥", title: "Onboarding social", desc: "Ver o que amigos apoiam e começar por causas validadas pela rede de confiança." },
          ]},
          { type: "quote", text: "\"E se ao invés de mostrar 200 causas, perguntássemos 5 coisas e mostrássemos 3 causas perfeitas?\" — Insight da sessão de How Might We" },
        ],
      },
      {
        label: "04. TESTE DE CONCEITO",
        title: "Validando com Usuários Reais",
        subtitle: "Testes de usabilidade com 15 usuários por conceito para identificar a solução mais promissora.",
        sections: [
          { type: "text", title: "Protocolo de Testes", text: "Testamos os 3 conceitos prototipados com 15 usuários cada, incluindo representantes dos 3 perfis identificados na pesquisa (ativos, inativos e nunca-ativados). Cada sessão incluiu tarefas específicas, think-aloud protocol e questionário pós-teste." },
          { type: "bullets", title: "Resultado dos Testes de Conceito", items: [
            "Conceito 2 (Match + Gamification) venceu com 87% de preferência geral",
            "Quiz de 5 perguntas reduziu tempo de match de 8min para 2min no protótipo",
            "Elemento social foi incorporado como feature secundária ao conceito vencedor",
            "Nunca-ativados tiveram a maior melhora: 0% → 73% de conclusão da primeira ação no protótipo",
          ]},
          { type: "cards", title: "Feedback por Perfil", cards: [
            { icon: "🟢", title: "Ativos", desc: "Adoraram o sistema de progresso e badges — 'finalmente vou poder ver meu impacto acumulado'." },
            { icon: "🟡", title: "Inativos", desc: "O filtro por disponibilidade resolveu a principal barreira — 'agora sim consigo encaixar na rotina'." },
            { icon: "🔴", title: "Nunca-ativados", desc: "O quiz eliminou a paralisia de escolha — 'em 2 minutos já tinha uma causa que faz sentido pra mim'." },
          ]},
        ],
      },
      {
        label: "05. REFINAMENTO",
        title: "Iteração com Propósito",
        subtitle: "2 rodadas de iteração baseadas nos feedbacks, com foco em clareza, confiança e momentum.",
        sections: [
          { type: "text", title: "Foco nas 3 Dimensões", text: "Após os testes de conceito, realizamos 2 rodadas de refinamento focadas em três dimensões: clareza (simplificar textos e reduzir carga cognitiva), confiança (adicionar avaliações, depoimentos e métricas de impacto das ONGs) e momentum (celebrar cada micro-ação do voluntário para manter engajamento)." },
          { type: "cards", title: "Features Refinadas", cards: [
            { icon: "🧠", title: "Match inteligente", desc: "Algoritmo conecta voluntário a causa com base em habilidades, localização e disponibilidade." },
            { icon: "🏅", title: "Sistema de progresso", desc: "Badges, streaks e impacto acumulado visível — cada ação pequena é celebrada." },
            { icon: "⭐", title: "Trust score", desc: "ONGs com avaliações, depoimentos e métricas de impacto para construir confiança." },
            { icon: "🔔", title: "Lembretes contextuais", desc: "Notificações baseadas na disponibilidade declarada, não em horários arbitrários." },
          ]},
          { type: "bullets", title: "Mudanças da Iteração 2", items: [
            "Textos reduzidos em 40% — cada tela comunica uma ideia principal",
            "Trust score das ONGs visível já no card de resultado do match",
            "Animação de celebração após primeira ação concluída",
            "Onboarding de 5 telas reduzido para 3 com informação progressiva",
          ]},
        ],
      },
      {
        label: "06. LANÇAMENTO",
        title: "Roll-out Gradual",
        subtitle: "Lançamento progressivo para 20% → 50% → 100% da base com monitoramento em tempo real.",
        sections: [
          { type: "text", title: "Estratégia de Lançamento", text: "Optamos por um roll-out gradual em 3 fases para minimizar riscos: 20% da base por 2 semanas, depois 50% por mais 2 semanas, e finalmente 100%. Cada fase era monitorada em tempo real com dashboards de métricas-chave e canais de feedback direto com os usuários." },
          { type: "cards", title: "Resultados Finais", cards: [
            { icon: "📈", title: "+60% engajamento", desc: "Usuários ativos mensais cresceram 60% nos primeiros 90 dias após lançamento completo." },
            { icon: "🎯", title: "12% → 31% ativação", desc: "Taxa de ativação (cadastro → primeira ação) mais que dobrou com o novo fluxo." },
            { icon: "👥", title: "+3.2k voluntários", desc: "3.200 novos voluntários ativos nos primeiros 90 dias de operação." },
            { icon: "⏱️", title: "–44% tempo de match", desc: "Tempo para encontrar uma causa compatível caiu de 8min para 4.5min." },
          ]},
          { type: "quote", text: "\"Pela primeira vez eu senti que o app entendeu o que eu quero e quando eu posso ajudar.\" — Voluntária durante beta test" },
        ],
      },
    ],
  },
{
  id: "novo-projeto",
  title: "GestUS",
  subtitle: "Descrição curta",
  desc: "Descrição longa",
  tags: ["Tag1", "Tag2"],
  category: "Categoria",
  color: "#HEXCOLOR",
  emoji: "🚀",
  year: "2024",
  role: "Seu Papel",
  duration: "Duração",
  team: "Equipe",
  overview: "Visão geral",
  problem: "Problema",
  solution: "Solução",
  process: [
    { step: "01", title: "Etapa 1", desc: "Descrição", icon: "🔍" },
    // Adicione mais etapas
  ],
  metrics: [
    { value: "Valor", label: "Label", sub: "Sub" },
    // Adicione mais métricas
  ],
  stakeholders: ["Stakeholder1"],
  methodologies: ["Metodologia1"],
  gallery: ["#COR1", "#COR2"],
}
 
=======
>>>>>>> 73a6e39 (Atualizações antigravity)
];
