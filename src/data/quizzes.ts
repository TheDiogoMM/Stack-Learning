import type { Pillar } from './lessons';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];        // length 4 (A–D)
  correctIndex: number;     // 0–3
  explanation: string;
  pillar?: Pillar;          // diagnostic questions carry their pillar
}

export interface LessonQuiz {
  lessonId: string;
  questions: QuizQuestion[];   // exactly 3
}

/** Diagnostic: 12 questions, 3 per pillar. */
export const diagnosticQuestions: QuizQuestion[] = [
  // Fundamentos
  { id: 'dg-fund-1', pillar: 'Fundamentos', prompt: 'O que um LLM faz fundamentalmente ao gerar texto?', options: ['Busca respostas num banco de dados fixo', 'Prediz o próximo token com base em probabilidade', 'Executa regras gramaticais codificadas à mão', 'Compila código em linguagem natural'], correctIndex: 1, explanation: 'Um LLM modela a distribuição de probabilidade do próximo token dado o contexto.' },
  { id: 'dg-fund-2', pillar: 'Fundamentos', prompt: 'O que é tokenização?', options: ['Criptografar o prompt', 'Dividir texto em unidades que o modelo processa', 'Validar a sintaxe do prompt', 'Comprimir a resposta final'], correctIndex: 1, explanation: 'Tokenização quebra o texto em tokens (sub-palavras) que o modelo consome.' },
  { id: 'dg-fund-3', pillar: 'Fundamentos', prompt: 'Embeddings representam principalmente:', options: ['O custo de uma chamada de API', 'Significado em um espaço vetorial', 'A latência do modelo', 'O número de parâmetros'], correctIndex: 1, explanation: 'Embeddings posicionam itens semanticamente próximos perto no espaço vetorial.' },
  // Integração
  { id: 'dg-int-1', pillar: 'Integração', prompt: 'RAG serve para:', options: ['Treinar o modelo do zero', 'Fundamentar respostas com dados recuperados', 'Reduzir o número de tokens', 'Acelerar o streaming'], correctIndex: 1, explanation: 'RAG injeta contexto recuperado para fundamentar a geração.' },
  { id: 'dg-int-2', pillar: 'Integração', prompt: 'Function calling permite que o modelo:', options: ['Reescreva seu próprio peso', 'Solicite a execução de ferramentas estruturadas', 'Ignore o system prompt', 'Aumente o context window'], correctIndex: 1, explanation: 'O modelo emite uma chamada estruturada que a aplicação executa.' },
  { id: 'dg-int-3', pillar: 'Integração', prompt: 'MCP (Model Context Protocol) padroniza:', options: ['O formato dos embeddings', 'A conexão entre modelos e fontes de contexto/ferramentas', 'A compressão de prompts', 'O fine-tuning distribuído'], correctIndex: 1, explanation: 'MCP é um protocolo aberto para conectar modelos a ferramentas e dados.' },
  // Autonomia
  { id: 'dg-aut-1', pillar: 'Autonomia', prompt: 'Um agente autônomo se distingue por:', options: ['Responder uma vez e parar', 'Planejar, agir e iterar em loop com ferramentas', 'Não usar LLM', 'Rodar apenas offline'], correctIndex: 1, explanation: 'Agentes operam em loops de raciocínio/ação até atingir o objetivo.' },
  { id: 'dg-aut-2', pillar: 'Autonomia', prompt: 'Em sistemas multi-agente, orquestração trata de:', options: ['Treinar cada agente isoladamente', 'Coordenar agentes especializados para uma meta comum', 'Eliminar o uso de ferramentas', 'Reduzir o número de tokens'], correctIndex: 1, explanation: 'Orquestração coordena papéis e fluxo entre agentes.' },
  { id: 'dg-aut-3', pillar: 'Autonomia', prompt: 'Memory & state em agentes existe para:', options: ['Aumentar a temperatura', 'Persistir contexto entre passos e sessões', 'Desativar ferramentas', 'Acelerar o tokenizer'], correctIndex: 1, explanation: 'Estado/memória mantêm continuidade ao longo do raciocínio.' },
  // Produção
  { id: 'dg-prod-1', pillar: 'Produção', prompt: 'Guardrails servem para:', options: ['Aumentar o context window', 'Restringir entradas/saídas a comportamentos seguros', 'Treinar embeddings', 'Reduzir custo de tokens sempre'], correctIndex: 1, explanation: 'Guardrails impõem limites de segurança e política.' },
  { id: 'dg-prod-2', pillar: 'Produção', prompt: 'Observabilidade de LLM foca em:', options: ['Só medir uptime', 'Rastrear prompts, respostas, custo e qualidade', 'Compilar o modelo', 'Criptografar embeddings'], correctIndex: 1, explanation: 'Observabilidade dá visibilidade de qualidade, custo e falhas.' },
  { id: 'dg-prod-3', pillar: 'Produção', prompt: 'Uma forma direta de reduzir custo é:', options: ['Sempre usar o maior modelo', 'Escolher o modelo certo e controlar tokens', 'Desligar caching', 'Aumentar a temperatura'], correctIndex: 1, explanation: 'Selecionar o modelo adequado e gerenciar tokens controla custo.' },
];

/** Lesson quizzes keyed by lesson id. */
export const lessonQuizzes: Record<string, LessonQuiz> = {
  'ai-fundamentos-o-que-e-um-llm': {
    lessonId: 'ai-fundamentos-o-que-e-um-llm',
    questions: [
      { id: 'llm-1', prompt: 'Um LLM gera texto ao:', options: ['Copiar de um banco de dados fixo', 'Prever o próximo token probabilisticamente', 'Aplicar regras gramaticais codificadas', 'Compilar linguagem natural em código'], correctIndex: 1, explanation: 'LLMs modelam a distribuição de probabilidade sobre o vocabulário e amostram o próximo token iterativamente.' },
      { id: 'llm-2', prompt: 'Temperatura 0.0 em um LLM produz:', options: ['Resposta aleatória diferente a cada chamada', 'Sempre o token mais provável (determinístico)', 'Erro de configuração', 'Saída mais longa'], correctIndex: 1, explanation: 'Temperatura zero remove aleatoriedade — o modelo sempre escolhe o token de maior probabilidade.' },
      { id: 'llm-3', prompt: 'O que NÃO é verdadeiro sobre LLMs por padrão?', options: ['Geram texto token a token', 'Têm acesso à internet em tempo real', 'Aprenderam com grandes volumes de texto', 'Usam parâmetros ajustados no treinamento'], correctIndex: 1, explanation: 'Por padrão, LLMs não têm acesso à internet. Acesso à web requer ferramentas externas (function calling/MCP).' },
    ],
  },

  'ai-fundamentos-a-arquitetura-transformer': {
    lessonId: 'ai-fundamentos-a-arquitetura-transformer',
    questions: [
      { id: 'tfm-1', prompt: 'A grande vantagem do Transformer sobre RNNs é:', options: ['Usar menos memória por token', 'Processar todos os tokens em paralelo via attention', 'Não precisar de treinamento', 'Ter vocabulário menor'], correctIndex: 1, explanation: 'O self-attention processa toda a sequência simultaneamente, viabilizando treinamento paralelo em GPU em escala.' },
      { id: 'tfm-2', prompt: 'Modelos geradores como GPT e Claude são do tipo:', options: ['Encoder-only', 'Encoder-Decoder', 'Decoder-only', 'CNN'], correctIndex: 2, explanation: 'LLMs modernos de chat usam arquitetura decoder-only: recebem um prompt e geram tokens autoregressivamente.' },
      { id: 'tfm-3', prompt: 'O Feed-Forward Network (FFN) em cada bloco Transformer:', options: ['Realiza o self-attention entre tokens', 'Armazena conhecimento factual e transforma por token', 'Faz a tokenização do texto', 'Calcula a loss de treinamento'], correctIndex: 1, explanation: 'A FFN (duas camadas lineares com ativação não-linear) é aplicada independentemente por token e "armazena" grande parte do conhecimento factual do modelo.' },
    ],
  },

  'ai-fundamentos-tokenizacao': {
    lessonId: 'ai-fundamentos-tokenizacao',
    questions: [
      { id: 'tok-1', prompt: 'Byte-Pair Encoding (BPE) divide texto em:', options: ['Palavras completas sempre', 'Sub-palavras aprendidas estatisticamente', 'Caracteres individuais', 'Sentenças inteiras'], correctIndex: 1, explanation: 'BPE aprende um vocabulário de sub-palavras frequentes, permitindo representar qualquer texto com tokens conhecidos.' },
      { id: 'tok-2', prompt: 'Por que texto em português usa mais tokens que em inglês?', options: ['Português tem mais vogais', 'Morfologia mais rica gera sub-palavras menos frequentes no vocabulário', 'Modelos são treinados em menos português', 'Tokenizers rejeitam acentos'], correctIndex: 1, explanation: 'A morfologia flexional do português (conjugações, plurais, acentos) cria mais variações de sub-palavras, aumentando o custo em tokens.' },
      { id: 'tok-3', prompt: 'O que são tokens especiais como <|system|>?', options: ['Erros de tokenização', 'Delimitadores de papel que estruturam a conversa', 'Tokens de alto custo cobrados extra', 'Tokens ignorados pelo modelo'], correctIndex: 1, explanation: 'Tokens especiais são inseridos pelo template de chat para delimitar system prompt, user e assistant, estruturando o contexto.' },
    ],
  },

  'ai-fundamentos-embeddings-e-espaco-vetorial': {
    lessonId: 'ai-fundamentos-embeddings-e-espaco-vetorial',
    questions: [
      { id: 'emb-1', prompt: 'Dois embeddings próximos no espaço vetorial indicam:', options: ['Mesmo número de tokens', 'Alta similaridade semântica', 'Mesmo idioma de origem', 'Custo de API igual'], correctIndex: 1, explanation: 'A proximidade geométrica entre embeddings representa similaridade de significado — o princípio central de como busca semântica funciona.' },
      { id: 'emb-2', prompt: 'Similaridade de cosseno entre embeddings mede:', options: ['A diferença de magnitude dos vetores', 'O ângulo entre os vetores (independente do tamanho)', 'O número de dimensões em comum', 'O custo de geração do embedding'], correctIndex: 1, explanation: 'Cosseno mede o ângulo entre vetores, ignorando magnitude — ideal para comparar embeddings que podem ter normas diferentes.' },
      { id: 'emb-3', prompt: 'Um banco vetorial (pgvector, Pinecone) é usado para:', options: ['Armazenar o modelo em si', 'Busca eficiente de vizinhos mais próximos em alta dimensão', 'Fazer fine-tuning', 'Gerenciar tokens de API'], correctIndex: 1, explanation: 'Bancos vetoriais implementam ANN (Approximate Nearest Neighbor) para encontrar os embeddings mais similares em milissegundos mesmo em milhões de vetores.' },
    ],
  },

  'ai-fundamentos-mecanismo-de-attention': {
    lessonId: 'ai-fundamentos-mecanismo-de-attention',
    questions: [
      { id: 'att-1', prompt: 'No self-attention, Query, Key e Value são:', options: ['Três bases de dados separadas', 'Projeções lineares aprendidas de cada embedding de token', 'Camadas de normalização', 'Parâmetros fixos durante a inferência'], correctIndex: 1, explanation: 'Q, K e V são obtidos multiplicando o embedding do token por matrizes de pesos aprendidos — é o coração do mecanismo de atenção.' },
      { id: 'att-2', prompt: 'Multi-head attention usa múltiplas cabeças para:', options: ['Reduzir o custo computacional à metade', 'Aprender diferentes tipos de relações entre tokens em paralelo', 'Processar sequências mais longas', 'Substituir o feed-forward network'], correctIndex: 1, explanation: 'Cada cabeça aprende um padrão diferente (sintaxe, semântica, correferência etc.), e seus outputs são concatenados.' },
      { id: 'att-3', prompt: 'Causal (masked) attention em modelos geradores garante que:', options: ['O modelo nunca erre', 'Cada token só veja tokens anteriores, não futuros', 'Todos os tokens recebam peso igual', 'O contexto seja comprimido'], correctIndex: 1, explanation: 'O masking aplica -∞ nas posições futuras antes do softmax, garantindo que a geração seja autoregressiva e não "trapaceie" vendo o futuro.' },
    ],
  },

  'ai-fundamentos-context-window-e-limites': {
    lessonId: 'ai-fundamentos-context-window-e-limites',
    questions: [
      { id: 'ctx-1', prompt: 'O context window inclui:', options: ['Apenas a pergunta do usuário', 'System prompt + histórico + documentos + pergunta + resposta', 'Só as mensagens do assistente', 'Apenas o system prompt'], correctIndex: 1, explanation: 'Tudo que entra e sai na chamada consome tokens do context window — system prompt, histórico, contexto RAG, pergunta e a própria resposta gerada.' },
      { id: 'ctx-2', prompt: 'O "Lost in the Middle" problem refere-se a:', options: ['Tokens perdidos por erro de rede', 'LLMs tendem a ignorar informação no meio de contextos longos', 'Modelos que esquecem o system prompt', 'Context window menor que o esperado'], correctIndex: 1, explanation: 'Pesquisas mostram que LLMs prestam mais atenção ao início e ao fim do contexto, podendo ignorar informação no meio.' },
      { id: 'ctx-3', prompt: 'Tokens de saída costumam custar em relação a tokens de entrada:', options: ['Igual', 'Mais baratos', 'Mais caros (tipicamente 3–5×)', 'Grátis em APIs modernas'], correctIndex: 2, explanation: 'Na maioria das APIs, output tokens custam significativamente mais que input tokens — ex: Claude 3.5 Sonnet cobra $3/MTok entrada e $15/MTok saída.' },
    ],
  },

  'ai-fundamentos-introducao-a-fine-tuning': {
    lessonId: 'ai-fundamentos-introducao-a-fine-tuning',
    questions: [
      { id: 'ft-1', prompt: 'Antes de fazer fine-tuning, você deve tentar:', options: ['Aumentar a temperatura', 'Prompt engineering, few-shot e RAG primeiro', 'Sempre treinar do zero', 'Reduzir o context window'], correctIndex: 1, explanation: 'Fine-tuning tem custo e complexidade. Prompt engineering bem feito e RAG resolvem a maioria dos casos sem precisar retreinar.' },
      { id: 'ft-2', prompt: 'LoRA (Low-Rank Adaptation) reduz o custo de fine-tuning ao:', options: ['Usar um dataset menor', 'Treinar apenas matrizes de baixo rank adicionadas, não os pesos originais', 'Remover camadas de atenção', 'Desativar o feed-forward'], correctIndex: 1, explanation: 'LoRA insere matrizes de atualização de baixo rank nas camadas de atenção, treinando ~0.1% dos parâmetros originais com qualidade comparável.' },
      { id: 'ft-3', prompt: 'Para fine-tuning supervisionado, o formato de dados precisa de:', options: ['Apenas o texto de saída desejada', 'Pares input → output de alta qualidade', 'Os pesos do modelo base', 'Tokens especiais removidos'], correctIndex: 1, explanation: 'Fine-tuning supervisionado requer exemplos com pares de entrada e saída esperada — o modelo aprende a replicar esse comportamento.' },
    ],
  },

  'ai-fundamentos-casos-de-uso-de-llms': {
    lessonId: 'ai-fundamentos-casos-de-uso-de-llms',
    questions: [
      { id: 'uso-1', prompt: 'Para qual caso LLMs entregam menos valor sozinhos?', options: ['Sumarização de documentos longos', 'Geração de rascunhos de texto', 'Aritmética precisa com números grandes', 'Extração estruturada de dados em texto'], correctIndex: 2, explanation: 'LLMs são ruins para aritmética confiável — use ferramentas/código para cálculos. Para texto e linguagem, são excelentes.' },
      { id: 'uso-2', prompt: 'Extração estruturada (texto → JSON) com LLM é mais confiável quando:', options: ['A temperatura é alta', 'Você usa function calling / structured outputs com schema definido', 'O modelo é pequeno', 'O prompt não tem exemplos'], correctIndex: 1, explanation: 'Function calling / structured outputs forçam o modelo a produzir JSON válido seguindo um schema, eliminando alucinações de formato.' },
      { id: 'uso-3', prompt: 'Ao avaliar viabilidade de um projeto com LLM, a primeira pergunta deve ser:', options: ['Qual modelo usar?', 'Qual é o custo de um erro nesta tarefa?', 'Quantos tokens o modelo suporta?', 'Qual temperatura usar?'], correctIndex: 1, explanation: 'O custo de erro define a tolerância do sistema: se erros são críticos, você precisa de guardrails, revisão humana, ou outra abordagem.' },
    ],
  },

  // ─── Trilha Dev Completo via Open Source ──────────────────────────────────

  'dev-opensource-orientacao-de-carreira-o-mapa-de-carreiras-developer-roadmap': {
    lessonId: 'dev-opensource-orientacao-de-carreira-o-mapa-de-carreiras-developer-roadmap',
    questions: [
      { id: 'road-1', prompt: 'O que o developer-roadmap (roadmap.sh) resolve principalmente?', options: ['Ensina uma linguagem de programação específica', 'Organiza a ordem de estudo por área de carreira', 'Substitui a necessidade de praticar código', 'Certifica desenvolvedores'], correctIndex: 1, explanation: 'O roadmap não ensina conteúdo — ele organiza em que ordem estudar cada tópico dentro de uma área.' },
      { id: 'road-2', prompt: 'Além dos roadmaps por área, o site roadmap.sh também oferece:', options: ['Apenas vídeos pagos', 'Best Practices e Questions para testar conhecimento', 'Certificação reconhecida por universidades', 'Apenas roadmaps de linguagens, não de papéis'], correctIndex: 1, explanation: 'O site tem seções de Best Practices (checklists) e Questions (bancos de perguntas) além dos roadmaps por papel/linguagem.' },
      { id: 'road-3', prompt: 'Por que existem versões "Beginner" de alguns roadmaps?', options: ['São roadmaps abandonados', 'Servem para quem está migrando de carreira ou nunca programou', 'São versões pagas', 'Substituem o roadmap completo para todos'], correctIndex: 1, explanation: 'As versões Beginner são mais enxutas, pensadas para quem está começando do zero ou trocando de área.' },
    ],
  },

  'dev-opensource-orientacao-de-carreira-escolhendo-sua-area-frontend-backend-ou-devops': {
    lessonId: 'dev-opensource-orientacao-de-carreira-escolhendo-sua-area-frontend-backend-ou-devops',
    questions: [
      { id: 'area-1', prompt: 'Segundo a regra de sequenciamento desta trilha, antes de estudar conteúdo técnico você deve:', options: ['Aprender todas as áreas ao mesmo tempo', 'Escolher uma área para focar primeiro', 'Ignorar o roadmap', 'Começar direto pelas entrevistas'], correctIndex: 1, explanation: 'A trilha recomenda escolher uma área (frontend, backend, DevOps...) antes de entrar em conteúdo técnico, para não se dispersar.' },
      { id: 'area-2', prompt: 'Qual é o erro mais comum apontado nesta aula?', options: ['Escolher backend em vez de frontend', 'Tentar seguir 3 roadmaps ao mesmo tempo logo no início', 'Estudar DevOps antes de programar', 'Não usar um roadmap'], correctIndex: 1, explanation: 'Seguir múltiplos roadmaps simultaneamente desde o início costuma levar ao abandono de todos eles.' },
      { id: 'area-3', prompt: 'A escolha de área feita nesta aula é:', options: ['Definitiva para toda a carreira', 'Um ponto de partida, não uma decisão permanente', 'Irrelevante para o restante da trilha', 'Só necessária para quem quer ser sênior'], correctIndex: 1, explanation: 'A maioria dos engenheiros transita entre áreas ao longo da carreira — mas precisa começar por uma para não se dispersar.' },
    ],
  },

  'dev-opensource-orientacao-de-carreira-seu-plano-de-estudos-personalizado': {
    lessonId: 'dev-opensource-orientacao-de-carreira-seu-plano-de-estudos-personalizado',
    questions: [
      { id: 'plano-1', prompt: 'Para cada repositório estudado, o plano desta trilha recomenda definir:', options: ['Apenas o tempo estimado', 'Objetivo, pré-requisitos, entregável, tempo estimado e critério de conclusão', 'Só o critério de conclusão', 'Nada além da ordem de leitura'], correctIndex: 1, explanation: 'O modelo de cronograma cobre cinco campos: objetivo de aprendizagem, pré-requisitos, entregável prático, tempo estimado e critério de conclusão.' },
      { id: 'plano-2', prompt: 'Segundo a regra de ouro do post original, as trilhas de entrevista (System Design e Algoritmos) devem ser ativadas:', options: ['No primeiro mês de estudo', 'Só quando a pessoa estiver buscando vaga ativamente', 'Nunca, são opcionais', 'Antes de escolher uma área'], correctIndex: 1, explanation: 'Estudar as trilhas de entrevista cedo demais desperdiça repetição espaçada — elas devem ser ativadas perto da busca ativa por vaga.' },
      { id: 'plano-3', prompt: 'Um dev pleno/sênior se preparando para entrevistas em big techs deve, segundo a tabela de perfis desta aula:', options: ['Começar pelo Pilar 1 de orientação de área', 'Ir direto aos Pilares 4 e 5, usando o Pilar 2 só como referência', 'Pular todos os pilares técnicos', 'Refazer o currículo do zero'], correctIndex: 1, explanation: 'Para o perfil (c), o foco recomendado é direto nos pilares de entrevista, revisitando fundamentos apenas como referência pontual.' },
    ],
  },

  'dev-opensource-fundamentos-reconstrucao-a-filosofia-do-build-your-own-x': {
    lessonId: 'dev-opensource-fundamentos-reconstrucao-a-filosofia-do-build-your-own-x',
    questions: [
      { id: 'byox-1', prompt: 'A proposta central do build-your-own-x é:', options: ['Usar sempre bibliotecas prontas', 'Reconstruir sistemas conhecidos do zero para entender como funcionam', 'Decorar comandos de ferramentas populares', 'Substituir a necessidade de teoria de CS'], correctIndex: 1, explanation: 'O repositório cataloga tutoriais para reconstruir sistemas (Git, bancos de dados, shells etc.) do zero, como forma de aprendizado profundo.' },
      { id: 'byox-2', prompt: 'O que é o "tutorial hell" mencionado na aula?', options: ['Um curso avançado de tutoriais', 'Consumir tutorial atrás de tutorial sem terminar um projeto sozinho', 'Um bug comum em tutoriais', 'A última etapa do build-your-own-x'], correctIndex: 1, explanation: 'Tutorial hell é o ciclo de consumir conteúdo sem nunca praticar de forma independente até o fim — o antídoto é reconstruir algo real.' },
      { id: 'byox-3', prompt: 'Ao escolher seu primeiro projeto de reconstrução, a recomendação é:', options: ['Escolher a tecnologia mais complexa disponível', 'Escolher algo que você já usa no dia a dia, na linguagem que já estuda', 'Aprender uma linguagem nova e um sistema complexo ao mesmo tempo', 'Escolher aleatoriamente'], correctIndex: 1, explanation: 'Reconstruir uma tecnologia que você já usa, numa linguagem que já conhece, reduz a carga cognitiva e aumenta a chance de terminar o projeto.' },
    ],
  },

  'dev-opensource-fundamentos-reconstrucao-fundamentacao-teorica-com-o-ossu': {
    lessonId: 'dev-opensource-fundamentos-reconstrucao-fundamentacao-teorica-com-o-ossu',
    questions: [
      { id: 'ossu-1', prompt: 'O currículo do OSSU busca ser equivalente a:', options: ['Um bootcamp de 3 meses', 'Uma graduação completa em Ciência da Computação', 'Um curso introdutório apenas', 'Uma certificação de uma única tecnologia'], correctIndex: 1, explanation: 'O OSSU é desenhado para corresponder aos requisitos de uma graduação em CS, usando material online de universidades como Harvard, MIT e Stanford.' },
      { id: 'ossu-2', prompt: 'Quando nenhum curso disponível atende aos critérios de qualidade do OSSU, o currículo recomenda:', options: ['Pular o tópico', 'Substituir por um livro', 'Usar qualquer curso, mesmo de baixa qualidade', 'Criar um curso próprio'], correctIndex: 1, explanation: 'O README do OSSU é explícito: quando não há curso que atenda aos critérios, o tópico é coberto por um livro em vez de um curso inadequado.' },
      { id: 'ossu-3', prompt: 'Qual é a duração e dedicação típicas estimadas pelo próprio OSSU?', options: ['3 meses, 40h/semana', 'Cerca de 2 anos, ~20h/semana', '6 meses, 5h/semana', '5 anos, 2h/semana'], correctIndex: 1, explanation: 'O README estima cerca de 2 anos de estudo dedicando aproximadamente 20 horas por semana.' },
    ],
  },

  'dev-opensource-fundamentos-reconstrucao-intercalando-teoria-e-pratica': {
    lessonId: 'dev-opensource-fundamentos-reconstrucao-intercalando-teoria-e-pratica',
    questions: [
      { id: 'inter-1', prompt: 'Por que fazer toda a teoria antes de qualquer prática costuma falhar?', options: ['Teoria é inútil', 'A teoria sem uso imediato tende a "evaporar" antes de ser aplicada', 'Prática é mais rápida que teoria', 'Não há relação entre as duas'], correctIndex: 1, explanation: 'Sem aplicação próxima no tempo, o conteúdo teórico perde fixação — daí a importância de intercalar com prática.' },
      { id: 'inter-2', prompt: 'O próprio currículo do OSSU já aplica a ideia de intercalação ao recomendar que:', options: ['Matemática seja feita depois de tudo', 'Cursos de matemática sejam feitos em paralelo com os cursos introdutórios', 'Só se estude programação, sem matemática', 'Matemática seja opcional'], correctIndex: 1, explanation: 'O OSSU recomenda cursar matemática em paralelo com os cursos introdutórios de programação, não em sequência isolada.' },
      { id: 'inter-3', prompt: 'Qual é um critério prático, segundo a aula, para saber quando parar a teoria e ir praticar?', options: ['Ter lido 100 páginas', 'Ficar 3 sessões seguidas sem escrever código', 'Nunca parar de estudar teoria', 'Esperar alguém mandar parar'], correctIndex: 1, explanation: 'Ficar várias sessões sem programar é sinal de que é hora de voltar para a prática, segundo o critério sugerido na aula.' },
    ],
  },

  'dev-opensource-fundamentos-reconstrucao-reconstruindo-um-sistema-real-do-zero': {
    lessonId: 'dev-opensource-fundamentos-reconstrucao-reconstruindo-um-sistema-real-do-zero',
    questions: [
      { id: 'recon-1', prompt: 'Por que o Git é sugerido como um bom primeiro projeto de reconstrução?', options: ['É o projeto mais longo do catálogo', 'É um projeto mais curto que ainda ensina uma lição real de arquitetura', 'Não ensina nada sobre estruturas de dados', 'Só existe em uma linguagem'], correctIndex: 1, explanation: 'Reimplementar comandos essenciais do Git é um projeto relativamente curto que ainda expõe conceitos reais como hashing de conteúdo e grafo de commits.' },
      { id: 'recon-2', prompt: 'Qual é o primeiro passo sugerido na estrutura mínima de um projeto de reconstrução?', options: ['Implementar tudo de uma vez', 'Escrever os requisitos em poucas linhas antes de codar', 'Copiar o código-fonte original', 'Pular direto para testes'], correctIndex: 1, explanation: 'O roteiro sugere começar delimitando os requisitos essenciais antes de implementar qualquer código.' },
      { id: 'recon-3', prompt: 'Por que reconstruir um sistema conta como "fundamentação", não só como prática?', options: ['Porque não tem relação com teoria', 'Porque força a aplicar na prática tópicos que o OSSU cobre em teoria, como estruturas de dados', 'Porque substitui a necessidade de portfólio', 'Porque é mais fácil que estudar teoria'], correctIndex: 1, explanation: 'Reconstruir sistemas como um SO ou o Git exige aplicar conceitos de gerência de memória, estruturas de dados e algoritmos de hashing — o ponto de encontro entre OSSU e build-your-own-x.' },
    ],
  },

  'dev-opensource-projetos-portfolio-o-catalogo-do-project-based-learning': {
    lessonId: 'dev-opensource-projetos-portfolio-o-catalogo-do-project-based-learning',
    questions: [
      { id: 'cat-1', prompt: 'Qual é a principal diferença entre o project-based-learning e o build-your-own-x?', options: ['São idênticos', 'O project-based-learning foca em aplicações completas; o build-your-own-x, em reconstruir infraestrutura', 'O project-based-learning só tem projetos em Python', 'O build-your-own-x não tem categorias'], correctIndex: 1, explanation: 'O build-your-own-x reconstrói peças de infraestrutura (bancos, Git, SOs); o project-based-learning cataloga projetos de aplicação completos por linguagem.' },
      { id: 'cat-2', prompt: 'Como o catálogo do project-based-learning está organizado principalmente?', options: ['Por número de estrelas', 'Por linguagem/stack de tecnologia', 'Por ordem alfabética apenas', 'Por data de publicação'], correctIndex: 1, explanation: 'O repositório organiza os projetos por linguagem/stack (JavaScript, Python, Go, Rust, Java, etc.), cada uma com subcategorias de projetos.' },
      { id: 'cat-3', prompt: 'Qual é a regra prática recomendada ao escolher projetos do catálogo?', options: ['Tentar fazer todos os projetos listados', 'Prefirir um projeto pequeno e 100% terminado a um grande e incompleto', 'Escolher sempre o projeto mais complexo', 'Ignorar a linguagem que já estuda'], correctIndex: 1, explanation: 'Portfólio se constrói com projetos que funcionam de ponta a ponta, não com projetos grandiosos e inacabados.' },
    ],
  },

  'dev-opensource-projetos-portfolio-portfolio-com-marcos-a-cada-2-meses': {
    lessonId: 'dev-opensource-projetos-portfolio-portfolio-com-marcos-a-cada-2-meses',
    questions: [
      { id: 'port-1', prompt: 'Qual é a cadência de marcos de portfólio recomendada pelo post original?', options: ['1 marco por semana', 'Pelo menos 1 marco a cada 2 meses', '1 marco por ano', 'Não há cadência definida'], correctIndex: 1, explanation: 'A regra de sequenciamento pede pelo menos 1 marco de portfólio a cada 2 meses, para evitar meses de estudo sem nada tangível.' },
      { id: 'port-2', prompt: 'O que torna um marco de portfólio válido, segundo a aula?', options: ['Ser mencionado em um currículo', 'Ser verificável — um projeto terminado, uma reconstrução documentada, um PR aceito, etc.', 'Ser aprovado por um professor', 'Ter mais de 1000 linhas de código'], correctIndex: 1, explanation: 'Um marco precisa ser verificável: algo concreto e observável, como um projeto publicado ou uma contribuição aceita.' },
      { id: 'port-3', prompt: 'Qual das três perguntas sugeridas para apresentar um projeto mais impressiona entrevistadores, segundo a aula?', options: ['"Quantas linhas de código tem?"', '"O que você faria diferente hoje?"', '"Quanto tempo levou?"', '"Quem mais participou?"'], correctIndex: 1, explanation: 'A pergunta sobre o que faria diferente hoje demonstra capacidade de reflexão crítica, não só execução — o que impressiona mais em entrevistas.' },
    ],
  },

  'dev-opensource-projetos-portfolio-projeto-integrador-unindo-os-6-repositorios': {
    lessonId: 'dev-opensource-projetos-portfolio-projeto-integrador-unindo-os-6-repositorios',
    questions: [
      { id: 'integ-1', prompt: 'Quantos dos 6 repositórios da trilha o projeto integrador precisa combinar, no mínimo?', options: ['Apenas 1', 'Pelo menos 3', 'Todos os 6 obrigatoriamente', 'Nenhum, é livre'], correctIndex: 1, explanation: 'A última regra de sequenciamento do post exige um projeto final combinando conceitos de pelo menos 3 dos 6 repositórios.' },
      { id: 'integ-2', prompt: 'No exemplo de projeto integrador da aula ("Git simplificado"), qual repositório contribui com as estruturas de dados da camada de armazenamento?', options: ['developer-roadmap', 'OSSU', 'system-design-primer', 'coding-interview-university'], correctIndex: 1, explanation: 'No exemplo, o OSSU contribui com estruturas de dados (árvores, hashing) aplicadas na camada de armazenamento de objetos.' },
      { id: 'integ-3', prompt: 'O que compõe o critério de conclusão do Pilar 3 inteiro?', options: ['Só o projeto integrador', '1 reconstrução documentada + 2 ou mais marcos + 1 projeto integrador combinando 3+ repositórios', 'Apenas ter um perfil no GitHub', 'Ter completado o currículo do OSSU'], correctIndex: 1, explanation: 'O critério combina a reconstrução do Pilar 2, os marcos regulares de portfólio e o projeto integrador final.' },
    ],
  },

  'dev-opensource-system-design-introducao-ao-system-design-com-o-primer': {
    lessonId: 'dev-opensource-system-design-introducao-ao-system-design-com-o-primer',
    questions: [
      { id: 'sdp-1', prompt: 'Qual é o primeiro passo do framework de 4 passos do system-design-primer?', options: ['Escalar o design imediatamente', 'Delimitar casos de uso, restrições e suposições', 'Escolher o banco de dados', 'Escrever o código do sistema'], correctIndex: 1, explanation: 'O primeiro passo é sempre esclarecer requisitos, restrições e suposições antes de desenhar qualquer coisa.' },
      { id: 'sdp-2', prompt: 'O que entrevistadores de system design avaliam mais, segundo a aula?', options: ['Se você chegou na arquitetura "certa"', 'O processo de raciocínio usado para chegar a uma solução', 'A velocidade de digitação', 'Se você decorou uma arquitetura pronta'], correctIndex: 1, explanation: 'Não existe uma única arquitetura correta — o que é avaliado é como você raciocina e justifica as escolhas.' },
      { id: 'sdp-3', prompt: 'Quais recursos de estudo o próprio repositório disponibiliza?', options: ['Apenas um PDF', 'Flashcards Anki e perguntas de entrevista resolvidas', 'Um curso pago obrigatório', 'Nenhum material de prática'], correctIndex: 1, explanation: 'O system-design-primer inclui flashcards Anki para repetição espaçada e perguntas de entrevista resolvidas, como Design Pastebin e Design a web crawler.' },
    ],
  },

  'dev-opensource-system-design-escalabilidade-cache-e-balanceamento-de-carga': {
    lessonId: 'dev-opensource-system-design-escalabilidade-cache-e-balanceamento-de-carga',
    questions: [
      { id: 'esc-1', prompt: 'Segundo o CAP theorem, um sistema distribuído não pode garantir simultaneamente:', options: ['Velocidade, custo e segurança', 'Consistência, Disponibilidade e Tolerância a partição', 'Frontend, Backend e DevOps', 'Cache, CDN e Load Balancer'], correctIndex: 1, explanation: 'O CAP theorem afirma que, em um sistema distribuído, só é possível garantir 2 das 3 propriedades: Consistência, Disponibilidade e Tolerância a partição.' },
      { id: 'esc-2', prompt: 'Qual a diferença prática mais comum entre load balancer e reverse proxy citada na aula?', options: ['São exatamente a mesma coisa', 'O load balancer geralmente distribui entre servidores idênticos; o reverse proxy pode rotear para servidores diferentes por regra', 'Reverse proxy só existe em CDNs', 'Load balancer não lida com tráfego HTTP'], correctIndex: 1, explanation: 'O load balancer tipicamente distribui carga entre réplicas idênticas; o reverse proxy pode rotear por regra para serviços diferentes.' },
      { id: 'esc-3', prompt: 'O sharding de banco de dados resolve principalmente:', options: ['Reduzir a necessidade de cache', 'Escalar escrita e volume de dados, distribuindo entre partições', 'Eliminar a necessidade de réplicas', 'Resolver problemas de frontend'], correctIndex: 1, explanation: 'Sharding particiona os dados entre múltiplos bancos para escalar escrita e volume, ao custo de mais complexidade para rotear queries.' },
    ],
  },

  'dev-opensource-system-design-simulando-uma-entrevista-de-system-design': {
    lessonId: 'dev-opensource-system-design-simulando-uma-entrevista-de-system-design',
    questions: [
      { id: 'sim-1', prompt: 'Qual é o erro mais comum apontado no roteiro de simulação desta aula?', options: ['Fazer perguntas de esclarecimento no início', 'Pular direto para detalhes de um componente sem fechar os requisitos antes', 'Discutir gargalos no fim', 'Fazer estimativas de capacidade'], correctIndex: 1, explanation: 'Pular os requisitos e ir direto aos detalhes técnicos costuma forçar um redesenho no meio da entrevista.' },
      { id: 'sim-2', prompt: 'No exemplo "Design Pastebin.com" da aula, por que cache agressivo faz sentido?', options: ['Porque a leitura é muito mais frequente que a escrita', 'Porque não há necessidade de armazenamento', 'Porque o sistema não escala', 'Porque não há metadados'], correctIndex: 0, explanation: 'Como leituras superam muito as escritas nesse tipo de sistema, cache agressivo na camada de leitura traz grande ganho.' },
      { id: 'sim-3', prompt: 'Quanto tempo o roteiro sugerido reserva para "esclarecer requisitos e restrições" no início da simulação?', options: ['20 minutos', '0-5 minutos', '30 minutos', 'Nenhum tempo, deve ser pulado'], correctIndex: 1, explanation: 'O roteiro reserva os primeiros 5 minutos para esclarecer requisitos antes de avançar para estimativas e design.' },
    ],
  },

  'dev-opensource-algoritmos-entrevistas-o-plano-do-coding-interview-university': {
    lessonId: 'dev-opensource-algoritmos-entrevistas-o-plano-do-coding-interview-university',
    questions: [
      { id: 'ciu-1', prompt: 'O coding-interview-university nasceu como:', options: ['Um curso pago de uma universidade', 'O plano de estudos pessoal de um engenheiro se preparando para entrevistas', 'Um projeto acadêmico oficial', 'Uma ferramenta de simulação automática de entrevistas'], correctIndex: 1, explanation: 'O repositório começou como o checklist pessoal do autor para se preparar para entrevistas em big techs, e depois virou referência pública.' },
      { id: 'ciu-2', prompt: 'Segundo os erros documentados no próprio repositório, qual prática deve ser feita desde o início, não só no final?', options: ['Fazer flashcards e resolver questões de código enquanto aprende cada tópico', 'Decorar todas as respostas antes de praticar', 'Ler toda a teoria primeiro, sem praticar', 'Ignorar revisão'], correctIndex: 0, explanation: 'O autor documenta que praticar código e usar flashcards apenas no final, em vez de durante o estudo, foi um dos seus próprios erros.' },
      { id: 'ciu-3', prompt: 'Por que o repositório recomenda escolher uma linguagem já conhecida para o plano de estudos?', options: ['Porque só aceita uma linguagem', 'Para evitar aprender sintaxe nova e algoritmos ao mesmo tempo', 'Porque outras linguagens são proibidas em entrevistas', 'Porque não faz diferença'], correctIndex: 1, explanation: 'Usar uma linguagem já conhecida evita a carga cognitiva de aprender sintaxe nova simultaneamente ao conteúdo de algoritmos.' },
    ],
  },

  'dev-opensource-algoritmos-entrevistas-estruturas-de-dados-e-complexidade-big-o': {
    lessonId: 'dev-opensource-algoritmos-entrevistas-estruturas-de-dados-e-complexidade-big-o',
    questions: [
      { id: 'ed-1', prompt: 'Qual notação representa o crescimento de uma busca binária?', options: ['O(1)', 'O(log n)', 'O(n²)', 'O(n!)'], correctIndex: 1, explanation: 'A busca binária divide o espaço de busca pela metade a cada passo, resultando em complexidade logarítmica O(log n).' },
      { id: 'ed-2', prompt: 'Por que declarar a complexidade da solução antes de ser perguntado é uma boa prática em entrevista?', options: ['Não faz diferença', 'Demonstra que você pensa em escala, não só em fazer o código funcionar', 'É obrigatório por regra da entrevista', 'Substitui a necessidade de testar o código'], correctIndex: 1, explanation: 'Declarar a complexidade proativamente sinaliza maturidade técnica e preocupação com escala.' },
      { id: 'ed-3', prompt: 'Segundo a aula, por que algoritmos de ordenação são tão citados em entrevistas?', options: ['Porque você vai reimplementá-los no trabalho todo dia', 'Porque são um veículo comum para testar raciocínio sobre trade-offs (tempo, espaço, estabilidade)', 'Porque são os únicos algoritmos que existem', 'Porque não têm relação com estruturas de dados'], correctIndex: 1, explanation: 'Ordenação serve como veículo para avaliar como o candidato raciocina sobre trade-offs, não porque será reimplementada no dia a dia.' },
    ],
  },

  'dev-opensource-algoritmos-entrevistas-simulando-uma-entrevista-tecnica-de-algoritmos': {
    lessonId: 'dev-opensource-algoritmos-entrevistas-simulando-uma-entrevista-tecnica-de-algoritmos',
    questions: [
      { id: 'simalgo-1', prompt: 'Na estrutura de entrevista de algoritmos apresentada, o que deve vir logo após ouvir o problema?', options: ['Implementar direto a solução mais otimizada', 'Fazer perguntas de esclarecimento e propor uma solução força-bruta', 'Perguntar o salário da vaga', 'Encerrar a entrevista'], correctIndex: 1, explanation: 'O roteiro sugere esclarecer o problema e propor uma solução força-bruta com sua complexidade antes de otimizar.' },
      { id: 'simalgo-2', prompt: 'Para o perfil (c) — pleno/sênior em big techs — a aula recomenda incluir também:', options: ['Apenas problemas de arrays', 'Perguntas de comportamento e revisão de projetos do portfólio', 'Somente teoria, sem prática', 'Ignorar o portfólio construído no Pilar 3'], correctIndex: 1, explanation: 'Para esse perfil, a preparação deve ir além do código, incluindo perguntas comportamentais e revisão do portfólio.' },
      { id: 'simalgo-3', prompt: 'Por que a aula recomenda ter perguntas preparadas para o entrevistador?', options: ['É uma formalidade sem importância', 'Sinaliza maturidade tanto quanto resolver o problema técnico', 'É obrigatório por lei', 'Substitui a necessidade de resolver o problema'], correctIndex: 1, explanation: 'O coding-interview-university é explícito: ter perguntas preparadas sobre o time e o processo demonstra maturidade profissional.' },
    ],
  },
};

/** Generic fallback quiz so every lesson can gate completion. */
export function quizForLesson(lessonId: string, lessonTitle: string): LessonQuiz {
  const bespoke = lessonQuizzes[lessonId];
  if (bespoke) return bespoke;
  return {
    lessonId,
    questions: [
      { id: 'g1', prompt: `Você revisou os conceitos centrais de "${lessonTitle}"?`, options: ['Sim, compreendi a ideia principal', 'Não revisei', 'Pulei o conteúdo', 'Não sei'], correctIndex: 0, explanation: 'Confirmar a leitura ativa a fixação do conteúdo.' },
      { id: 'g2', prompt: 'Qual atitude reforça o aprendizado desta aula?', options: ['Aplicar o conceito num exemplo próprio', 'Ignorar a prática', 'Decorar sem entender', 'Pular para a próxima sem revisar'], correctIndex: 0, explanation: 'Aplicação prática consolida o conhecimento.' },
      { id: 'g3', prompt: 'O conteúdo se conecta melhor quando você:', options: ['Relaciona com o que já sabe', 'Estuda isolado', 'Evita anotações', 'Não pergunta nada'], correctIndex: 0, explanation: 'Conectar com conhecimento prévio melhora a retenção.' },
    ],
  };
}
