import type { Lesson, Pillar, YoutubeVideo } from './lessons';

interface Seed { title: string; difficulty: Lesson['difficulty']; time: number; }

const PILAR_ORIENTACAO = 'Orientação de Carreira';
const PILAR_FUNDAMENTOS = 'Fundamentos & Reconstrução';
const PILAR_PROJETOS = 'Projetos & Portfólio';
const PILAR_SYSTEM_DESIGN = 'System Design';
const PILAR_ALGORITMOS = 'Algoritmos & Entrevistas';

const PILLAR_SEEDS: Record<string, Seed[]> = {
  [PILAR_ORIENTACAO]: [
    { title: 'O mapa de carreiras: developer-roadmap', difficulty: 'Iniciante', time: 30 },
    { title: 'Escolhendo sua área: frontend, backend ou DevOps', difficulty: 'Iniciante', time: 30 },
    { title: 'Seu plano de estudos personalizado', difficulty: 'Intermediário', time: 40 },
  ],
  [PILAR_FUNDAMENTOS]: [
    { title: 'A filosofia do build-your-own-x', difficulty: 'Iniciante', time: 30 },
    { title: 'Fundamentação teórica com o OSSU', difficulty: 'Intermediário', time: 45 },
    { title: 'Intercalando teoria e prática', difficulty: 'Intermediário', time: 35 },
    { title: 'Reconstruindo um sistema real do zero', difficulty: 'Avançado', time: 50 },
  ],
  [PILAR_PROJETOS]: [
    { title: 'O catálogo do project-based-learning', difficulty: 'Iniciante', time: 30 },
    { title: 'Portfólio com marcos a cada 2 meses', difficulty: 'Intermediário', time: 40 },
    { title: 'Projeto integrador: unindo os 6 repositórios', difficulty: 'Avançado', time: 55 },
  ],
  [PILAR_SYSTEM_DESIGN]: [
    { title: 'Introdução ao system design com o Primer', difficulty: 'Intermediário', time: 40 },
    { title: 'Escalabilidade, cache e balanceamento de carga', difficulty: 'Intermediário', time: 45 },
    { title: 'Simulando uma entrevista de system design', difficulty: 'Avançado', time: 50 },
  ],
  [PILAR_ALGORITMOS]: [
    { title: 'O plano do coding-interview-university', difficulty: 'Intermediário', time: 40 },
    { title: 'Estruturas de dados e complexidade (Big O)', difficulty: 'Intermediário', time: 45 },
    { title: 'Simulando uma entrevista técnica de algoritmos', difficulty: 'Avançado', time: 50 },
  ],
};

const slug = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
   .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// ─── Conteúdo real: pilar Orientação de Carreira ────────────────────────────

const ORIENTACAO_CONTENT: Record<string, string> = {
  'dev-opensource-orientacao-de-carreira-o-mapa-de-carreiras-developer-roadmap': `# O mapa de carreiras: developer-roadmap

Antes de escrever a primeira linha de código de uma trilha de estudos, você precisa responder a uma pergunta simples: **por onde começar?** É exatamente esse o problema que o [developer-roadmap](https://github.com/kamranahmedse/developer-roadmap) resolve — com **359 mil estrelas** e **44,4 mil forks**, é um dos repositórios mais populares do GitHub.

## O que é o roadmap.sh

O repositório alimenta o site [roadmap.sh](https://roadmap.sh): roadmaps interativos, artigos e recursos organizados por área de atuação. Cada roadmap é um mapa visual — você clica nos nós para ler mais sobre cada tópico.

Alguns exemplos reais do catálogo:

| Categoria | Exemplos de roadmaps |
|---|---|
| Papéis (roles) | Frontend, Backend, DevOps, Full Stack, Data Engineer, QA, Software Architect |
| Linguagens | JavaScript, TypeScript, Python, Go, Rust, Java, PHP |
| Especializações | AI Engineer, System Design, Cyber Security, Blockchain, UX Design |
| Fundamentos | Computer Science, Data Structures and Algorithms, Git and GitHub |

> Cada roadmap principal também tem uma versão **Beginner** mais enxuta (ex: Frontend Beginner Roadmap) — comece por ela se você está migrando de carreira ou nunca programou.

## Best Practices e Questions

Além dos roadmaps, o site tem duas seções extras muito usadas:

- **Best Practices** — checklists interativos (ex: Backend Performance, API Security, Code Review).
- **Questions** — bancos de perguntas para testar seu conhecimento (JavaScript, React, Backend, Frontend).

## Como isso vira uma trilha de estudos

O roadmap não ensina — ele **organiza**. Ele te diz a ordem certa das coisas e evita o erro mais comum de quem começa sozinho: pular fundamentos e ir direto para frameworks avançados.

> **Regra prática:** use o roadmap para decidir *o que* estudar e *em que ordem*. Para o *como* (conteúdo real, prática, teoria formal), os próximos 5 repositórios desta trilha entram em cena.

## Próximos passos

Na próxima aula você vai usar o roadmap para de fato escolher uma área — frontend, backend ou DevOps — antes de seguir para qualquer conteúdo técnico.
`,

  'dev-opensource-orientacao-de-carreira-escolhendo-sua-area-frontend-backend-ou-devops': `# Escolhendo sua área: frontend, backend ou DevOps

A primeira regra de sequenciamento desta trilha é direta: **escolha uma área antes de mergulhar em conteúdo técnico**. Sem isso, você corre o risco de estudar um pouco de tudo e não avançar de verdade em nada.

## As três portas de entrada mais comuns

| Área | Do que trata | Sinal de que combina com você |
|---|---|---|
| **Frontend** | Interfaces, interação, experiência do usuário | Você gosta de ver resultado visual imediato |
| **Backend** | Regras de negócio, dados, infraestrutura por trás da aplicação | Você gosta de resolver problemas de lógica e escala |
| **DevOps** | Automação, infraestrutura, entrega contínua | Você gosta de otimizar processos e "fazer tudo funcionar junto" |

> Isso não é uma escolha para a vida toda. A maioria dos engenheiros seniores acaba transitando entre essas áreas — mas **precisa começar por uma**.

## Como decidir na prática

1. Abra o roadmap da área que mais te atrai (ex: [Frontend Roadmap](https://roadmap.sh/frontend), [Backend Roadmap](https://roadmap.sh/backend), [DevOps Roadmap](https://roadmap.sh/devops)).
2. Leia os 3 primeiros nós de cada um.
3. Pergunte-se: "eu ficaria curioso para aprender isso mesmo sem ninguém me obrigando?"

Se a resposta for sim para mais de uma área, tudo bem — **Full Stack** também é um roadmap válido, só exige mais tempo de dedicação.

## O erro mais comum

> Tentar seguir 3 roadmaps ao mesmo tempo no primeiro mês. O resultado quase sempre é abandonar os três. Escolha um, avance até o primeiro marco de portfólio (pilar 3 desta trilha), e só depois considere expandir.

## Próximos passos

Com a área escolhida, a próxima aula te ajuda a transformar isso em um plano de estudos real, com tempo estimado e critérios de conclusão.
`,

  'dev-opensource-orientacao-de-carreira-seu-plano-de-estudos-personalizado': `# Seu plano de estudos personalizado

Esta aula fecha o pilar de Orientação com o documento mais importante da sua jornada: **o seu plano de estudos**. Ele não precisa ser rígido, mas precisa existir por escrito.

## O modelo de cronograma desta trilha

Para cada repositório que você for estudar, defina cinco coisas:

| Campo | Pergunta que ele responde |
|---|---|
| Objetivo de aprendizagem | O que você deve saber *fazer* ao final? |
| Pré-requisitos | O que precisa estar concluído antes? |
| Entregável prático | Que projeto/exercício/simulado prova o aprendizado? |
| Tempo estimado | Quantas semanas, assumindo X horas/semana? |
| Critério de conclusão | Como saber que está pronto para avançar? |

## Adaptando para o seu perfil

Os próximos pilares desta trilha servem para **três perfis diferentes** — adapte o ritmo e o foco conforme o seu:

| Perfil | Foco principal | O que pode pular por agora |
|---|---|---|
| **(a) Iniciante completo** | Pilares 1 e 2 (Orientação + Fundamentos), com calma | Pilares 4 e 5 (entrevistas) — deixe para quando já tiver base |
| **(b) Júnior buscando 1º emprego em até 12 meses** | Pilar 2 (fundamentos rápidos) → Pilar 3 (portfólio) → Pilar 4/5 quando começar a se candidatar | Cursos avançados de CS que não são pré-requisito de vaga júnior |
| **(c) Pleno/sênior se preparando para entrevistas em big techs** | Pilar 4 e 5 diretamente, revisitando o Pilar 2 só como referência | Pilar 1 (você já sabe sua área) |

> **Regra de ouro do post original:** as duas trilhas de entrevista (System Design e Algoritmos) ficam para o final, e só são ativadas quando você estiver **buscando vaga ativamente** — estudá-las cedo demais desperdiça repetição espaçada.

## Referência de linha do tempo

O próprio [currículo do OSSU](https://github.com/ossu/computer-science) disponibiliza uma planilha de estimativa de conclusão (você copia, preenche a data de início e horas semanais, e ela recalcula a data de término). Use uma lógica parecida para o restante da trilha: defina a data de início, marque conclusões reais, e deixe a estimativa se ajustar.

## Próximos passos

Com o plano no papel, o Pilar 2 começa: entender por que "aprender construindo" é mais eficaz do que só consumir teoria — e como o build-your-own-x e o OSSU se complementam.
`,
};

// ─── Conteúdo real: pilar Fundamentos & Reconstrução ────────────────────────

const FUNDAMENTOS_CONTENT: Record<string, string> = {
  'dev-opensource-fundamentos-reconstrucao-a-filosofia-do-build-your-own-x': `# A filosofia do build-your-own-x

O [build-your-own-x](https://github.com/codecrafters-io/build-your-own-x), da CodeCrafters, tem mais de **500 mil estrelas** — e a proposta é radicalmente simples: a melhor forma de entender uma tecnologia é **reconstruí-la do zero**.

## O catálogo de "reconstrua o seu"

O repositório organiza tutoriais por categoria de sistema a reconstruir:

| Categoria | Exemplos reais do catálogo |
|---|---|
| Ferramentas de linha de comando | \`cowsay\`, \`lolcat\`, \`fortune\` em Go |
| Banco de dados | *Let's Build a Simple Database* (C), *Build Your Own Redis from Scratch* |
| Git | Reimplementar comandos do Git em várias linguagens |
| Docker | Construir um runtime de containers simplificado |
| Shell | Interpretadores de linha de comando do zero |
| Motor de regex | Implementar um mecanismo de expressões regulares |
| Linguagem de programação | Compiladores e interpretadores próprios |
| Modelo de IA | *A Large Language Model (LLM)* em Python, do zero |
| Rede/BitTorrent | Clientes de rede reimplementados peça por peça |

> O nome do repositório é literal: \`## Build your own <insert-technology-here>\` — a lista cresce constantemente com contribuições da comunidade.

## Por que reconstruir em vez de só usar

Usar um banco de dados pronto ensina a *API* dele. **Construir um do zero** ensina o *porquê* de cada decisão de design — indexação, transações, paginação em disco. É a diferença entre decorar comandos e entender o sistema por trás deles.

> **Armadilha comum:** cair no "tutorial hell" — consumir tutorial atrás de tutorial sem nunca terminar um projeto sozinho. O antídoto do build-your-own-x é justamente reconstruir algo *real*, ainda que simplificado, até o fim.

## Como escolher seu primeiro projeto

1. Pegue uma tecnologia que você já **usa** no dia a dia (Git, um banco de dados, um servidor web).
2. Procure a categoria correspondente no repositório.
3. Escolha o tutorial na linguagem que você já está estudando — não aprenda uma linguagem nova e um sistema complexo ao mesmo tempo.

## Próximos passos

Na próxima aula você vai ver o outro lado da moeda: como o currículo do OSSU fornece a teoria formal de Ciência da Computação que sustenta essas reconstruções.
`,

  'dev-opensource-fundamentos-reconstrucao-fundamentacao-teorica-com-o-ossu': `# Fundamentação teórica com o OSSU

O [OSSU (Open Source Society University) — computer-science](https://github.com/ossu/computer-science) tem **206 mil estrelas** e **25,5 mil forks**. A proposta: um **currículo completo de graduação em Ciência da Computação**, usando exclusivamente material online — muito dele de Harvard, MIT, Stanford e Princeton.

## Estrutura do currículo

| Bloco | Cobre | Duração típica |
|---|---|---|
| **Intro CS** | Primeiro contato com computação e programação | 14 semanas |
| **Core CS** | Equivalente aos 3 primeiros anos de uma graduação em CS | A maior parte do currículo |
| **Advanced CS** | Equivalente ao último ano — eletivas por interesse | Escolha sua ênfase |
| **Final Project** | Projeto para consolidar e demonstrar o conhecimento | Avaliado pela comunidade |

Dentro de **Core CS**, as áreas obrigatórias são: programação, matemática, ferramentas de CS, sistemas, teoria, segurança, aplicações e ética. Um exemplo real do bloco de sistemas:

\`\`\`
Build a Modern Computer from First Principles: From Nand to Tetris  — 6 semanas
Operating Systems: Three Easy Pieces                                — 10-12 semanas
Computer Networking: a Top-Down Approach                           — 8 semanas
\`\`\`

## Duração e critérios de qualidade

O próprio README é honesto sobre o esforço: **cerca de 2 anos**, dedicando ~20 horas/semana. Os cursos aceitos no currículo precisam:

- estar abertos para matrícula e rodar regularmente (idealmente self-paced);
- ter qualidade pedagógica alta;
- seguir os padrões do **CS 2013** (diretrizes curriculares oficiais para graduação em CS).

> Quando nenhum curso atende a esses critérios, o OSSU recomenda um **livro** no lugar — a barra de qualidade vem antes da conveniência.

## Um exemplo real: CS50

A aula em vídeo desta lição é a **Aula 0 do CS50 2024** (o curso introdutório de Harvard, dublado/legendado em português) — é o tipo exato de material que compõe o bloco *Intro CS* do currículo do OSSU.

## Próximos passos

Ter teoria e ter prática são coisas diferentes — a próxima aula mostra como intercalar OSSU e build-your-own-x sem que um trave o outro.
`,

  'dev-opensource-fundamentos-reconstrucao-intercalando-teoria-e-pratica': `# Intercalando teoria e prática

A segunda regra de sequenciamento do post é a mais importante deste pilar: **não faça toda a teoria e só depois toda a prática**. Intercale.

## Por que a ordem "tudo teoria, depois tudo prática" falha

Se você faz 6 meses seguidos só de cursos teóricos do OSSU, chega no primeiro projeto do build-your-own-x sem "memória muscular" de programar — a teoria evapora sem uso imediato. O caminho inverso (só prática, sem teoria) também falha: você copia soluções sem entender o "porquê" por trás delas.

> A prática certa: tentar aplicar algo, perceber que não sabe o suficiente, voltar para a teoria puntual daquele gap, e retornar à prática. Isso cria os "cliques" de entendimento que ficam.

## Um exemplo de intercalação real

O próprio currículo do OSSU já assume isso ao recomendar que os cursos de **matemática** sejam feitos **em paralelo** com os cursos introdutórios de programação — não em sequência.

Aplicando essa lógica ao restante desta trilha:

| Semana | Foco teórico (OSSU) | Foco prático (build-your-own-x) |
|---|---|---|
| 1–2 | Curso introdutório de programação | Configurar ambiente + primeiro script pequeno |
| 3–4 | Estruturas de dados básicas | Escolher 1ª categoria do build-your-own-x (ex: CLI tool) |
| 5–8 | CS Tools (terminal, shell, Git) | Reconstruir um projeto usando o que aprendeu de Git |
| 9+ | Sistemas (Nand to Tetris, SO) | Projeto de reconstrução mais ambicioso (aula seguinte) |

## Critério prático para saber quando alternar

- Ficou **3 sessões seguidas** sem escrever código? Pare a teoria e vá construir algo pequeno.
- Ficou **travado no mesmo bug** por mais de 1 sessão sem entender a causa raiz? Pare e busque a teoria específica daquele gap.

## Próximos passos

Com o ritmo de intercalação definido, a próxima aula parte para a prática pesada: reconstruir um sistema real do zero usando o build-your-own-x.
`,

  'dev-opensource-fundamentos-reconstrucao-reconstruindo-um-sistema-real-do-zero': `# Reconstruindo um sistema real do zero

Esta é a aula mais prática do pilar de Fundamentos: escolher e executar seu primeiro projeto de reconstrução completo, do catálogo do build-your-own-x.

## Escolhendo o projeto certo para começar

Duas categorias são especialmente boas para quem está começando esse tipo de projeto:

- **Sistema operacional** — ex: seguir uma série como *"Construindo um sistema operacional do zero"* (o vídeo desta aula é o episódio 1 dessa série real, em português).
- **Git** — reimplementar os comandos essenciais (\`init\`, \`add\`, \`commit\`, \`log\`) é um projeto menor, mais rápido de terminar, e ensina exatamente como um repositório versiona arquivos por trás dos bastidores.

> Se está em dúvida, comece pelo Git: é o projeto mais curto do catálogo que ainda ensina uma lição de arquitetura real (hashing de conteúdo, árvores de objetos, grafo de commits).

## Estrutura mínima de um projeto de reconstrução

\`\`\`
1. Escreva os requisitos em 5 linhas (o que o sistema PRECISA fazer)
2. Rode o sistema original e observe seu comportamento real
3. Implemente a versão mais simples possível que passe no requisito 1
4. Adicione requisitos um de cada vez, testando a cada passo
5. Pare quando cobrir os requisitos centrais — não precisa ser feature-complete
\`\`\`

## Por que isso conta como fundamentação, não só prática

Reconstruir um sistema operacional ou o Git força você a aplicar, na prática, exatamente os tópicos que o OSSU cobre em teoria: gerência de memória, estruturas de dados, algoritmos de hashing. É o ponto onde os dois repositórios se encontram.

> **Critério de conclusão desta aula:** você tem um repositório público, mesmo que pequeno, com um README explicando o que foi reconstruído e por quê.

## Próximos passos

Com seu primeiro projeto de reconstrução no bolso, o Pilar 3 amplia isso para um catálogo inteiro de projetos por linguagem — e para a disciplina de portfólio com marcos regulares.
`,
};

// ─── Conteúdo real: pilar Projetos & Portfólio ──────────────────────────────

const PROJETOS_CONTENT: Record<string, string> = {
  'dev-opensource-projetos-portfolio-o-catalogo-do-project-based-learning': `# O catálogo do project-based-learning

O [project-based-learning](https://github.com/practical-tutorials/project-based-learning) tem mais de **270 mil estrelas** e resolve um problema diferente do build-your-own-x: em vez de reconstruir peças de infraestrutura, ele cataloga **tutoriais de projetos de aplicação real**, organizados por linguagem/tecnologia.

## Como o catálogo está organizado

| Linguagem/Stack | Exemplos reais de projetos catalogados |
|---|---|
| **JavaScript** | Projetos com React, Next.js, Angular, Vue, Node, D3.js |
| **Python** | Web scraping, ciência de dados, machine learning, OpenCV, deep learning, bots |
| **Go** | Ferramentas de linha de comando, servidores |
| **Rust** | Projetos de sistemas e performance |
| **C/C++** | Programação de rede, OpenGL |
| **Java, Kotlin, Swift, Dart/Flutter** | Aplicações mobile e desktop |
| **Ruby (on Rails), PHP, Haskell, Scala, R** | Projetos web e de dados específicos de cada ecossistema |

> Diferente do build-your-own-x (que reconstrói *infraestrutura*), aqui o foco é **aplicações completas**: um scraper, um dashboard, um app mobile, um bot.

## Como usar isso na sua trilha

1. Volte à área escolhida no Pilar 1 (frontend, backend, DevOps...).
2. Vá até a seção da linguagem/stack correspondente no catálogo.
3. Escolha **um projeto de cada vez** — o objetivo não é fazer todos, é terminar alguns de ponta a ponta.

> **Regra prática:** prefira um projeto pequeno e 100% terminado a um projeto ambicioso e 60% pronto. Portfólio se constrói com coisas que funcionam, não com coisas grandiosas e incompletas.

## Próximos passos

Escolher projetos é só metade do trabalho — a próxima aula cobre a disciplina de transformar esses projetos em um portfólio real, com marcos regulares.
`,

  'dev-opensource-projetos-portfolio-portfolio-com-marcos-a-cada-2-meses': `# Portfólio com marcos a cada 2 meses

Uma das regras de sequenciamento mais concretas do post original é esta: **insira pelo menos 1 marco (milestone) de portfólio a cada 2 meses**. Sem essa cadência, é fácil estudar por 6 meses e não ter nada tangível para mostrar.

## O que conta como um "marco"

Um marco de portfólio não precisa ser um projeto gigante — precisa ser **verificável**:

| Tipo de marco | Exemplo concreto |
|---|---|
| Projeto terminado | Um app do catálogo do project-based-learning, publicado e funcionando |
| Reconstrução documentada | O projeto do build-your-own-x da aula anterior, com README explicando decisões |
| Contribuição open-source | Um PR aceito em qualquer um dos 6 repositórios desta trilha |
| Conteúdo público | Um post técnico explicando algo que você aprendeu construindo |

## Um cronograma de marcos de exemplo

\`\`\`
Mês 0-2:  Marco 1 — primeiro projeto pequeno terminado e publicado no GitHub
Mês 2-4:  Marco 2 — reconstrução do build-your-own-x, documentada
Mês 4-6:  Marco 3 — projeto de portfólio na área escolhida (frontend/backend/DevOps)
Mês 6-8:  Marco 4 — projeto integrador (próxima aula)
\`\`\`

## Como estruturar a apresentação

Cada marco deve responder três perguntas no README ou na página do projeto:

1. **Que problema esse projeto resolve?**
2. **Que decisões técnicas você tomou e por quê?**
3. **O que você faria diferente hoje?**

> A terceira pergunta é a que mais impressiona recrutadores e entrevistadores técnicos — mostra capacidade de reflexão crítica, não só execução.

## Próximos passos

Com a disciplina de marcos regulares estabelecida, a última aula deste pilar sobe a régua: um projeto integrador que combina pelo menos 3 dos 6 repositórios desta trilha.
`,

  'dev-opensource-projetos-portfolio-projeto-integrador-unindo-os-6-repositorios': `# Projeto integrador: unindo os 6 repositórios

Esta é a aula-síntese do Pilar 3: um **projeto final integrador**, exigido pela última regra de sequenciamento do post — ele precisa combinar conceitos de **pelo menos 3 dos 6 repositórios** desta trilha.

## Um exemplo real de projeto integrador

\`\`\`
Objetivo: um "Git simplificado com backend de armazenamento próprio"

- developer-roadmap  → escolher o roadmap de Backend como guia de tecnologias
- build-your-own-x   → reimplementar os comandos centrais do Git (init, add, commit)
- OSSU               → aplicar estruturas de dados (árvores, hashing) na camada de
                        armazenamento de objetos
- project-based-learning → usar um projeto de referência da stack escolhida
                             (ex: um servidor HTTP simples em Node/Go) para expor
                             o repositório via API
\`\`\`

Esse único projeto toca 4 dos 6 repositórios da trilha — exatamente o espírito de "integrador".

## Roteiro para montar o seu

1. **Escolha o domínio** — algo que você já reconstruiu parcialmente no Pilar 2 (ex: um sistema de arquivos, um mini banco de dados, um interpretador).
2. **Adicione uma camada de aplicação** — usando um projeto de referência do project-based-learning na sua stack.
3. **Documente a arquitetura** — um diagrama simples (mesmo em texto) mostrando como as peças se conectam.
4. **Publique com um README de nível "entrevista"** — motivação, arquitetura, decisões, limitações conhecidas.

## Critério de conclusão do pilar inteiro

> Você tem, no mínimo: 1 reconstrução documentada (Pilar 2), 2+ marcos de portfólio (aula anterior) e 1 projeto integrador combinando 3+ repositórios. Esse conjunto é o que vai para o currículo e para o LinkedIn.

## Próximos passos

Com portfólio pronto, a trilha muda de fase: os Pilares 4 e 5 preparam você para as duas entrevistas técnicas mais comuns — system design e algoritmos. Ative-os quando estiver buscando vaga ativamente, não antes.
`,
};

// ─── Conteúdo real: pilar System Design ─────────────────────────────────────

const SYSTEM_DESIGN_CONTENT: Record<string, string> = {
  'dev-opensource-system-design-introducao-ao-system-design-com-o-primer': `# Introdução ao system design com o Primer

O [system-design-primer](https://github.com/donnemartin/system-design-primer) tem cerca de **356 mil estrelas** e é a referência mais citada para se preparar para entrevistas de **arquitetura de sistemas em grande escala**.

## Os 4 passos para responder qualquer pergunta de system design

O próprio repositório documenta uma abordagem estruturada:

\`\`\`
1. Delimitar casos de uso, restrições e suposições
2. Criar um design de alto nível (componentes principais e como se conectam)
3. Detalhar o design de cada componente central
4. Escalar o design (identificar e resolver gargalos)
\`\`\`

> Entrevistadores de system design avaliam mais o **processo** de raciocínio do que a resposta "certa" — não existe uma única arquitetura correta.

## Índice de tópicos do repositório

O Primer organiza o conteúdo em um índice extenso; os pilares centrais são:

| Bloco | Tópicos |
|---|---|
| Princípios | Performance vs escalabilidade, latência vs throughput, disponibilidade vs consistência (CAP theorem) |
| Rede | DNS, CDN, load balancer, reverse proxy |
| Aplicação | Microsserviços, service discovery |
| Dados | Bancos relacionais, replicação, sharding, federação, desnormalização |

## Recursos de estudo do próprio repositório

- **Flashcards Anki** — para fixar os conceitos por repetição espaçada.
- **Perguntas de entrevista resolvidas** — ex: "Design Pastebin.com", "Design a Twitter timeline", "Design a web crawler".
- **Perguntas de design orientado a objetos** — complementares ao design de sistemas distribuídos.

## Próximos passos

Com o framework dos 4 passos em mãos, a próxima aula aprofunda os tópicos técnicos centrais: escalabilidade, cache e balanceamento de carga.
`,

  'dev-opensource-system-design-escalabilidade-cache-e-balanceamento-de-carga': `# Escalabilidade, cache e balanceamento de carga

Esta aula cobre o núcleo técnico do system-design-primer — os conceitos que aparecem em praticamente toda entrevista de arquitetura.

## CAP theorem e consistência

Em um sistema distribuído, você não pode garantir simultaneamente **Consistência**, **Disponibilidade** e **Tolerância a partição** — precisa escolher 2:

| Escolha | Prioriza | Exemplo de uso |
|---|---|---|
| **CP** | Consistência + tolerância a partição | Sistemas financeiros |
| **AP** | Disponibilidade + tolerância a partição | Redes sociais, feeds |

Dentro disso, o Primer detalha padrões de consistência (fraca, eventual, forte) e de disponibilidade (fail-over ativo-passivo/ativo-ativo, replicação master-slave/master-master).

## Load balancer e reverse proxy

\`\`\`
Load Balancer     → distribui requisições entre vários servidores de aplicação
Reverse Proxy     → centraliza acesso a um ou mais servidores, escondendo a
                     topologia interna do cliente
\`\`\`

> Diferença prática: um load balancer normalmente distribui carga entre servidores **idênticos**; um reverse proxy pode rotear para servidores **diferentes** por regra (ex: \`/api\` vai para um serviço, \`/static\` vai para outro).

## Cache e CDN

- **CDN (Content Delivery Network)** — serve conteúdo estático a partir de servidores geograficamente próximos do usuário. Pode ser *push* (você envia o conteúdo antecipadamente) ou *pull* (o CDN busca sob demanda e cacheia).
- **Cache de aplicação** — reduz consultas repetidas ao banco de dados, mas exige uma estratégia de invalidação.

## Banco de dados em escala

| Técnica | O que resolve | Trade-off |
|---|---|---|
| Replicação (master-slave) | Escalar leitura | Latência de replicação, ponto único de falha na escrita |
| Sharding | Escalar escrita e volume de dados | Complexidade de rotear queries entre shards |
| Desnormalização | Reduzir joins custosos | Duplicação de dados, risco de inconsistência |

## Próximos passos

Com os conceitos técnicos cobertos, a última aula do pilar simula uma entrevista real de system design, usando as perguntas documentadas no próprio repositório.
`,

  'dev-opensource-system-design-simulando-uma-entrevista-de-system-design': `# Simulando uma entrevista de system design

Esta aula fecha o Pilar 4 com prática deliberada: pegar uma das perguntas reais catalogadas no system-design-primer e resolvê-la usando o framework de 4 passos.

## Perguntas reais do repositório

\`\`\`
- Design Pastebin.com (ou Bit.ly)
- Design the Twitter timeline and search (ou Facebook feed and search)
- Design a web crawler
- Design Mint.com
- Design the data structures for a social network
- Design a key-value store for a search engine
- Design Amazon's sales ranking by category feature
- Design a system that scales to millions of users on AWS
\`\`\`

## Roteiro de simulação (45 minutos, como numa entrevista real)

\`\`\`
0-5 min   → Esclarecer requisitos e restrições (perguntas ao "entrevistador")
5-15 min  → Estimativas de capacidade (back-of-the-envelope): usuários, QPS, storage
15-30 min → Design de alto nível: componentes e como se conectam
30-40 min → Aprofundar 1-2 componentes centrais (o entrevistador geralmente direciona)
40-45 min → Discutir gargalos e como escalar cada um
\`\`\`

> **Erro mais comum:** pular direto para os detalhes de um componente sem antes fechar os requisitos. Isso quase sempre leva a redesenhar tudo no meio da entrevista.

## Exemplo de aplicação: "Design Pastebin.com"

1. **Requisitos:** usuário cola texto, recebe um link curto; texto pode expirar; leitura muito mais frequente que escrita.
2. **Estimativas:** decida uma ordem de grandeza de escritas/dia e leituras/dia — isso já indica se cache agressivo faz sentido (spoiler: sim, dado que leitura >> escrita).
3. **Design de alto nível:** load balancer → serviço de API → banco de metadados + object storage para o conteúdo → CDN para leitura.
4. **Aprofundar:** como gerar o identificador curto sem colisão (hash + verificação, ou contador distribuído)?
5. **Escalar:** cache na frente do banco de metadados; sharding do object storage por identificador.

## Próximos passos

System design cobre arquitetura. O Pilar 5 fecha a trilha com o outro pilar clássico de entrevistas técnicas: algoritmos e estruturas de dados, via coding-interview-university.
`,
};

// ─── Conteúdo real: pilar Algoritmos & Entrevistas ──────────────────────────

const ALGORITMOS_CONTENT: Record<string, string> = {
  'dev-opensource-algoritmos-entrevistas-o-plano-do-coding-interview-university': `# O plano do coding-interview-university

O [coding-interview-university](https://github.com/jwasham/coding-interview-university) tem cerca de **355 mil estrelas**. Nasceu como o plano de estudos pessoal de um engenheiro se preparando para entrevistas em big techs — e virou um checklist estruturado, usado por milhões de candidatos.

## Como o plano está organizado

\`\`\`
1. Escolha uma linguagem de programação para o estudo e para a entrevista
2. Estude os tópicos na ordem sugerida (Big-O → estruturas de dados → árvores →
   ordenação → grafos → mais conhecimento → revisão final)
3. Pratique questões de código enquanto aprende cada tópico — não só depois
4. Use flashcards para fixação por repetição espaçada
5. Faça uma revisão final antes de se candidatar
\`\`\`

## Os erros documentados no próprio repositório

O autor lista, de forma explícita, os erros que ele mesmo cometeu:

| Erro | Como evitar |
|---|---|
| "Você não vai lembrar de tudo" | Use flashcards continuamente, não só no fim |
| Estudar teoria sem praticar código | Resolva questões *enquanto* aprende cada tópico |
| Falta de foco | Escolha um plano e siga — evite pular entre recursos diferentes |

## Escolhendo a linguagem

O repositório recomenda escolher **uma linguagem já conhecida** para o plano de estudos (evita aprender sintaxe nova e algoritmos ao mesmo tempo) e, separadamente, confirmar qual linguagem é aceita na entrevista específica — C++, Java e Python são as mais aceitas por grandes empresas.

## Próximos passos

Com o plano estruturado, a próxima aula entra no conteúdo técnico central: complexidade algorítmica e as estruturas de dados que aparecem em praticamente toda entrevista.
`,

  'dev-opensource-algoritmos-entrevistas-estruturas-de-dados-e-complexidade-big-o': `# Estruturas de dados e complexidade (Big O)

Esta aula cobre o núcleo técnico do coding-interview-university: os tópicos que aparecem, na ordem sugerida pelo próprio repositório, do início ao fim do estudo.

## Complexidade algorítmica (Big-O)

Antes de qualquer estrutura de dados, o plano começa por **análise assintótica**: entender como o tempo/espaço de um algoritmo cresce conforme a entrada cresce.

| Notação | Nome | Exemplo |
|---|---|---|
| O(1) | Constante | Acessar um elemento de array por índice |
| O(log n) | Logarítmica | Busca binária |
| O(n) | Linear | Percorrer uma lista uma vez |
| O(n log n) | Log-linear | Bons algoritmos de ordenação (merge sort) |
| O(n²) | Quadrática | Loops aninhados sobre a mesma entrada |

> **Regra prática:** numa entrevista, declare a complexidade da sua solução *antes* de ser perguntado — isso já demonstra que você pensa em escala, não só em "fazer funcionar".

## Estruturas de dados centrais do plano

\`\`\`
Arrays e Strings   → acesso O(1), busca O(n)
Listas ligadas     → inserção/remoção O(1) nas pontas, busca O(n)
Pilhas e filas     → LIFO / FIFO — base de parsers, BFS, undo/redo
Tabelas hash       → acesso médio O(1), fundamental em 80% das soluções de entrevista
Árvores            → hierarquia, busca binária em árvores balanceadas O(log n)
Grafos             → BFS/DFS, caminhos mínimos, ordenação topológica
\`\`\`

## Ordenação: o exemplo mais citado em entrevista

O repositório dedica uma seção inteira a algoritmos de ordenação — não porque você vá reimplementá-los no trabalho, mas porque eles são o veículo mais comum para testar raciocínio sobre trade-offs (tempo vs espaço, estável vs instável, in-place vs não).

## Próximos passos

Com a base técnica coberta, a última aula da trilha simula uma entrevista real de algoritmos, incluindo as perguntas mais frequentes documentadas pela comunidade.
`,

  'dev-opensource-algoritmos-entrevistas-simulando-uma-entrevista-tecnica-de-algoritmos': `# Simulando uma entrevista técnica de algoritmos

Última aula da trilha: colocar tudo em prática com uma simulação de entrevista técnica de algoritmos — o par exato do Pilar 4 (system design), mas para código.

## Estrutura de uma entrevista de algoritmos real

\`\`\`
0-5 min   → Entrevistador apresenta o problema; você faz perguntas de esclarecimento
5-10 min  → Você propõe uma solução força-bruta e sua complexidade
10-30 min → Você implementa uma solução otimizada, narrando o raciocínio
30-40 min → Testes manuais com casos de borda (entrada vazia, duplicatas, negativos)
40-45 min → Perguntas para o entrevistador (ver seção final)
\`\`\`

## Adaptando pelo perfil (retomando a aula de plano personalizado)

| Perfil | Como usar esta aula |
|---|---|
| **(a) Iniciante completo** | Foque em entender o *processo* de resolução, não em decorar respostas |
| **(b) Júnior buscando 1º emprego** | Pratique 2-3 problemas/semana dos tópicos centrais (arrays, hash tables, árvores) |
| **(c) Pleno/sênior em big techs** | Inclua também perguntas de comportamento + revisão de projetos do seu portfólio (Pilar 3) |

## Não cometa os erros documentados no repositório

> "Você não vai lembrar de tudo" — revise com flashcards. "Não pratique só depois de estudar" — resolva questões desde o primeiro tópico. "Foco" — um plano de cada vez, sem pular entre recursos.

## Tenha perguntas para o entrevistador

O plano do coding-interview-university é explícito sobre isso: leve perguntas preparadas sobre o time, o processo de code review, e como é o dia a dia — isso sinaliza maturidade tanto quanto resolver o problema técnico.

## Fechando a trilha

Você percorreu os 6 repositórios na ordem pensada pelo post original: orientação (roadmap) → fundamentação e reconstrução (build-your-own-x + OSSU) → prática e portfólio (project-based-learning) → as duas entrevistas técnicas mais comuns (system design + algoritmos). O próximo passo é seu: aplicar para vagas, usando o portfólio do Pilar 3 e o preparo técnico dos Pilares 4 e 5.
`,
};

// ─── Vídeos PT-BR verificados (título, canal e duração conferidos direto na página do YouTube) ──

const ORIENTACAO_VIDEOS: Record<string, YoutubeVideo[]> = {
  'dev-opensource-orientacao-de-carreira-o-mapa-de-carreiras-developer-roadmap': [
    { title: '5 repositórios para APRENDER PROGRAMAÇÃO ( ROADMAPS COMPLETOS - material GRATUITO)', youtubeId: 'TRJmCeUc_jY', creator: 'Attekita Dev', duration: 10 },
  ],
  'dev-opensource-orientacao-de-carreira-escolhendo-sua-area-frontend-backend-ou-devops': [
    { title: 'Programador BACKEND ou FRONTEND? qual carreira escolher?', youtubeId: 'mpQP_EBBiw0', creator: 'Attekita Dev', duration: 10 },
  ],
  'dev-opensource-orientacao-de-carreira-seu-plano-de-estudos-personalizado': [
    { title: 'Roadmap de Estudos de Programação', youtubeId: 'N8_YcsO06zI', creator: 'Elton Marques', duration: 11 },
  ],
};

const FUNDAMENTOS_VIDEOS: Record<string, YoutubeVideo[]> = {
  'dev-opensource-fundamentos-reconstrucao-a-filosofia-do-build-your-own-x': [
    { title: 'Como aprender programação de forma INTELIGENTE, sem perder tempo com coisas INÚTEIS', youtubeId: 'OqiuC8bdxb4', creator: 'Rafaella Ballerini', duration: 18 },
  ],
  'dev-opensource-fundamentos-reconstrucao-fundamentacao-teorica-com-o-ossu': [
    { title: 'CS50 2024 | Scratch (Aula 0) - Curso de Introdução à Ciência da Computação de Harvard', youtubeId: 'mR6jktYAOqs', creator: 'estude.org', duration: 125 },
  ],
  'dev-opensource-fundamentos-reconstrucao-intercalando-teoria-e-pratica': [
    { title: 'Método infalível para Aprender Programação sozinho em 2026', youtubeId: 'Z_P8lwrrtEw', creator: 'Stack Mobile', duration: 36 },
  ],
  'dev-opensource-fundamentos-reconstrucao-reconstruindo-um-sistema-real-do-zero': [
    { title: '[LOS/T #1] Construindo um sistema operacional do zero', youtubeId: 'pYZK1xiNMEg', creator: 'debxp (Blau Araujo)', duration: 144 },
  ],
};

const PROJETOS_VIDEOS: Record<string, YoutubeVideo[]> = {
  'dev-opensource-projetos-portfolio-o-catalogo-do-project-based-learning': [
    { title: '10 PROJETOS PARA PRATICAR PROGRAMAÇÃO E ADICIONAR NO PORTFÓLIO', youtubeId: 'tFMD5WM4FQ8', creator: 'gabcodes', duration: 8 },
  ],
  'dev-opensource-projetos-portfolio-portfolio-com-marcos-a-cada-2-meses': [
    { title: 'Portfólio de Programador: 5 Projetos que Garantem Contratação', youtubeId: 'ME58RWmVhe8', creator: 'Attekita Dev', duration: 27 },
  ],
  'dev-opensource-projetos-portfolio-projeto-integrador-unindo-os-6-repositorios': [
    { title: 'Como ter Ideias Incríveis para Projetos de Programação que farão do seu PORTFÓLIO um SUCESSO!', youtubeId: 'z2kNoS8jfMg', creator: 'Attekita Dev', duration: 14 },
  ],
};

const SYSTEM_DESIGN_VIDEOS: Record<string, YoutubeVideo[]> = {
  'dev-opensource-system-design-introducao-ao-system-design-com-o-primer': [
    { title: 'Passando em entrevistas de System Design / Lousa Branca', youtubeId: '6OrA-xnxyyk', creator: 'Full Cycle', duration: 15 },
  ],
  'dev-opensource-system-design-escalabilidade-cache-e-balanceamento-de-carga': [
    { title: 'Entrevista de System Design: Criando a Arquitetura de vídeo streaming: NETFLIX, YouTube, Prime Video', youtubeId: 'Z3CiojHv1mM', creator: 'Leonardo Zamariola', duration: 51 },
  ],
  'dev-opensource-system-design-simulando-uma-entrevista-de-system-design': [
    { title: 'System Design - Arquitetura de sistemas na prática | Dias de Dev', youtubeId: 'mkEd5OP-oKA', creator: 'Dias de Dev', duration: 12 },
  ],
};

const ALGORITMOS_VIDEOS: Record<string, YoutubeVideo[]> = {
  'dev-opensource-algoritmos-entrevistas-o-plano-do-coding-interview-university': [
    { title: 'Algoritmo e Estrutura de Dados: O início da Jornada de um Programador!', youtubeId: 'O_Cc-Xzc0zM', creator: 'Cod3r Cursos', duration: 45 },
  ],
  'dev-opensource-algoritmos-entrevistas-estruturas-de-dados-e-complexidade-big-o': [
    { title: 'Estrutura de Dados (A famosa ED que todo dev tem que aprender) // Dicionário do Programador', youtubeId: 'EfF1M7myAyY', creator: 'Código Fonte TV', duration: 12 },
  ],
  'dev-opensource-algoritmos-entrevistas-simulando-uma-entrevista-tecnica-de-algoritmos': [
    { title: 'Os 3 LeetCodes que mais caem em entrevista', youtubeId: 'sjqB70KIfog', creator: 'Augusto Galego', duration: 32 },
  ],
};

const ALL_CONTENT: Record<string, string> = {
  ...ORIENTACAO_CONTENT,
  ...FUNDAMENTOS_CONTENT,
  ...PROJETOS_CONTENT,
  ...SYSTEM_DESIGN_CONTENT,
  ...ALGORITMOS_CONTENT,
};

const ALL_VIDEOS: Record<string, YoutubeVideo[]> = {
  ...ORIENTACAO_VIDEOS,
  ...FUNDAMENTOS_VIDEOS,
  ...PROJETOS_VIDEOS,
  ...SYSTEM_DESIGN_VIDEOS,
  ...ALGORITMOS_VIDEOS,
};

// ─── Build ────────────────────────────────────────────────────────────────────

function buildPillar(pillar: Pillar, seeds: Seed[], startOrder: number): Lesson[] {
  return seeds.map((s, i) => {
    const id = `dev-opensource-${slug(pillar)}-${slug(s.title)}`;
    const next = seeds[i + 1];
    return {
      id,
      title: s.title,
      technology: 'Dev Open Source',
      track: 'dev-opensource',
      pillar,
      pillarOrder: i + 1,
      difficulty: s.difficulty,
      estimatedTime: s.time,
      order: startOrder + i,
      tags: ['open-source', 'carreira', slug(pillar)],
      youtubeVideos: ALL_VIDEOS[id] ?? [],
      content: ALL_CONTENT[id],
      nextLesson: next ? { id: `dev-opensource-${slug(pillar)}-${slug(next.title)}`, title: next.title } : undefined,
    } satisfies Lesson;
  });
}

function buildAll(): Lesson[] {
  const order: Pillar[] = [PILAR_ORIENTACAO, PILAR_FUNDAMENTOS, PILAR_PROJETOS, PILAR_SYSTEM_DESIGN, PILAR_ALGORITMOS];
  const out: Lesson[] = [];
  let running = 1;
  for (const p of order) {
    const built = buildPillar(p, PILLAR_SEEDS[p], running);
    out.push(...built);
    running += built.length;
  }
  return out;
}

export const devOpensourceLessons: Lesson[] = buildAll();
