import { makeId } from "./utils"

export const INITIAL_CONVERSATIONS = [
  {
    id: "c1",
    title: "Derivadas e Regra da Cadeia",
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    messageCount: 12,
    preview: "Explicação passo a passo da regra da cadeia com exemplos práticos...",
    pinned: true,
    folder: "Cálculo",
    messages: [
      {
        id: makeId("m"),
        role: "user",
        content: "Pode me explicar a regra da cadeia em derivadas?",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: makeId("m"),
        role: "assistant",
        content: "Claro! A regra da cadeia é usada quando temos uma função composta. Vou explicar passo a passo com exemplos.",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 60000).toISOString(),
      },
    ],
  },
  {
    id: "c2",
    title: "Leis de Newton - Exercícios",
    updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    messageCount: 22,
    preview: "Resolvendo problemas de dinâmica com as três leis de Newton...",
    pinned: false,
    folder: "Física",
    messages: [],
  },
  {
    id: "c3",
    title: "Integral Definida",
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    messageCount: 9,
    preview: "Cálculo de área sob a curva usando integrais definidas...",
    pinned: false,
    folder: "Cálculo",
    messages: [],
  },
  {
    id: "c4",
    title: "Cinemática - MRU e MRUV",
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    messageCount: 17,
    preview: "Diferenças entre movimento uniforme e uniformemente variado...",
    pinned: true,
    folder: "Física",
    messages: [],
  },
  {
    id: "c5",
    title: "Matrizes e Determinantes",
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    messageCount: 6,
    preview: "Operações com matrizes e cálculo de determinantes 3x3...",
    pinned: false,
    folder: "Álgebra Linear",
    messages: [],
  },
  {
    id: "c6",
    title: "Termodinâmica - 1ª Lei",
    updatedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    messageCount: 31,
    preview: "Conservação de energia em sistemas termodinâmicos...",
    pinned: false,
    folder: "Física",
    messages: [],
  },
  {
    id: "c7",
    title: "Limites e Continuidade",
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    messageCount: 8,
    preview: "Conceitos fundamentais de limites e funções contínuas...",
    pinned: false,
    folder: "Cálculo",
    messages: [],
  },
  {
    id: "c8",
    title: "Eletromagnetismo - Lei de Faraday",
    updatedAt: new Date(Date.now() - 50 * 60 * 1000).toISOString(),
    messageCount: 14,
    preview: "Indução eletromagnética e aplicações práticas...",
    pinned: false,
    folder: "Física",
    messages: [],
  },
  {
    id: "c9",
    title: "Equações Diferenciais",
    updatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    messageCount: 40,
    preview: "Métodos de resolução de EDOs de primeira ordem...",
    pinned: false,
    folder: "Cálculo",
    messages: [],
  },
  {
    id: "c10",
    title: "Vetores e Geometria Analítica",
    updatedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    messageCount: 11,
    preview: "Operações vetoriais e produto escalar/vetorial...",
    pinned: false,
    folder: "Álgebra Linear",
    messages: [],
  },
  {
    id: "c11",
    title: "Óptica Geométrica",
    updatedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    messageCount: 5,
    preview: "Reflexão, refração e formação de imagens em espelhos...",
    pinned: false,
    folder: "Física",
    messages: [],
  },
]

export const INITIAL_TEMPLATES = [
  {
    id: "t1",
    name: "Resolver Exercício",
    content: `**Exercício para Resolver**

**Disciplina:**
[Matemática / Física]

**Enunciado:**
[Cole ou digite o enunciado do exercício aqui]

**O que já tentei:**
[Descreva sua tentativa de resolução]

**Onde estou com dúvida:**
[Especifique o ponto de dificuldade]

**Nível de detalhe desejado:**
- [ ] Explicação completa passo a passo
- [ ] Apenas dicas para continuar
- [ ] Verificar minha resolução`,
    snippet: "Template para pedir ajuda com exercícios de forma organizada...",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "t2",
    name: "Explicar Conceito",
    content: `**Conceito para Explicar**

**Tópico:**
[Nome do conceito ou teoria]

**Contexto:**
- Disciplina: [Cálculo / Física / Álgebra Linear]
- Nível: [Básico / Intermediário / Avançado]

**O que já sei sobre o assunto:**
[Seu conhecimento prévio]

**Formato preferido:**
- [ ] Com analogias do dia a dia
- [ ] Com fórmulas e demonstrações
- [ ] Com exemplos práticos
- [ ] Com diagramas e visualizações`,
    snippet: "Template para pedir explicações de conceitos teóricos...",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "t3",
    name: "Revisar para Prova",
    content: `**Revisão para Prova**

**Disciplina:**
[Nome da disciplina]

**Data da Prova:**
[Data]

**Conteúdo Programático:**
1. Tópico 1
2. Tópico 2
3. Tópico 3

**Pontos que domino:**
- Item A
- Item B

**Pontos de maior dificuldade:**
- Item X
- Item Y

**Tipo de ajuda:**
- [ ] Resumo dos conceitos principais
- [ ] Lista de exercícios para praticar
- [ ] Fórmulas importantes
- [ ] Simulado com questões`,
    snippet: "Template para organizar revisão antes de provas...",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "t4",
    name: "Analisar Imagem",
    content: `**Análise de Exercício por Imagem**

**Tipo de Problema:**
[Descreva brevemente o tipo - ex: integral, problema de física, sistema de equações]

**O que preciso:**
- [ ] Resolução completa do exercício
- [ ] Explicação do método de resolução
- [ ] Identificar onde errei (se já tentei)
- [ ] Indicar fórmulas necessárias

**Observações:**
[Informações adicionais sobre a imagem ou exercício]

*Anexe a imagem do exercício usando o botão +*`,
    snippet: "Template para enviar fotos de exercícios para análise...",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const INITIAL_FOLDERS = [
  { id: "f1", name: "Cálculo" },
  { id: "f2", name: "Física" },
  { id: "f3", name: "Álgebra Linear" },
]
