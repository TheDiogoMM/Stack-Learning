# Padrão de trilhas + pipeline de geração automática

## Contexto

O Stack Learning hoje tem 2 trilhas: **Stack Sketchain** (7 tecnologias, lista linear
de aulas, sem pilares) e **Engenharia de IA** (4 pilares fixos — Fundamentos,
Integração, Autonomia, Produção — com diagnóstico de 12 perguntas e navegação em
accordion). O objetivo deste trabalho é dois:

1. Documentar o padrão de dados/conteúdo que essas trilhas já seguem.
2. Generalizar o app e criar uma skill (`.claude/skills/nova-trilha`) que permite
   criar novas trilhas completas — aulas, quizzes, vídeos do YouTube em pt-br —
   a partir de qualquer conteúdo que o usuário fornecer (texto, link, arquivo,
   repositório GitHub), sem precisar tocar em rotas ou componentes a cada trilha
   nova.

Cada trilha nova é sempre **independente** (próprio `TrackId`, poster, cor) e
sempre usa **pilares adaptativos** (3–5 módulos derivados do conteúdo real, não
os 4 nomes fixos da trilha IA). O diagnóstico de 12 perguntas continua exclusivo
da trilha IA — não é generalizado.

## Modelo de dados

### Tipos (`src/data/lessons.ts`)

```ts
export type Technology = 'React 19' | 'Next.js 15.5' | ... | <novos literais>;
export type TrackId = 'stack' | 'ai' | <novos literais>;
export type Pillar = string; // solto — nomes de módulo livres por trilha
```

- `Technology` e `TrackId` continuam **union literal**. A skill edita essas
  declarações (adiciona o novo literal) toda vez que cria uma trilha.
- `Pillar` vira `string` solto. Motivo: os 4 nomes da trilha IA são consumidos
  pelo diagnóstico (`scoring.ts`), mas nomes de pilar de trilhas novas são
  específicos de cada trilha — mantê-los em union global infla o tipo sem
  ganho real de type-safety. `scoring.ts` não muda (continua com seu array
  local `PILLARS: Pillar[]` das 4 strings da trilha IA — ainda válido com
  `Pillar = string`).

### `PillarMeta` (`src/data/tracks.ts`)

```ts
export interface PillarMeta {
  id: Pillar;
  track: TrackId;   // NOVO — a que trilha esse pilar pertence
  order: number;
  color: string;
  blurb: string;
}
```

`PILLARS: PillarMeta[]` deixa de ser implicitamente só da trilha IA — passa a
conter os pilares de todas as trilhas que usam o modelo de pilares (IA + todas
as trilhas novas geradas). Filtragem por trilha: `PILLARS.filter(p => p.track === trackId)`.

### Arquivo de aulas por trilha

Cada trilha nova ganha `src/data/<trackId>Lessons.ts` no mesmo formato de
`aiLessons.ts` (seeds de título/dificuldade/tempo por pilar + conteúdo real em
markdown por lesson id), exportando um array de `Lesson[]` mesclado na linha
`export const allLessons: Lesson[] = [...lessons, ...aiLessons, ...]` em
`lessons.ts` (mesmo padrão do merge de `aiLessons`) — **não** dentro do array
`lessons`, que continua exclusivo da trilha `stack`.

### Quizzes

`quizzes.ts` ganha entradas em `lessonQuizzes` para cada aula da trilha nova —
mesmo formato de hoje: exatamente 3 perguntas, 4 alternativas, `correctIndex`,
`explanation`.

## Componentes / rotas

### `TrackPage.tsx` (novo, generaliza `AITrackPage.tsx`)

- Recebe `trackId: string` (e `initialPillar?`, `onNavigate`) em vez de ser
  hard-coded para IA.
- Filtra `PILLARS` por `p.track === trackId` e aulas por `l.pillar === p.id`.
- Mantém a lógica de accordion + lock sequencial (pilar N só abre se pilar N-1
  estiver 100% completo) — já genérica hoje, só precisa parar de depender do
  array `PILLARS` global sem filtro.
- O bloco de diagnóstico (hero: "Iniciar avaliação diagnóstica") só renderiza
  quando `trackId === 'ai'`. Para outras trilhas esse bloco não aparece.
- `AITrackPage.tsx` pode virar um wrapper fino de `TrackPage` com
  `trackId="ai"` (ou ser substituído diretamente — decisão de implementação,
  não afeta o contrato externo da rota `'ai-track'`).

### `App.tsx`

- Rota `'ai-track'` continua existindo e funcionando exatamente como hoje
  (compatibilidade).
- Nova rota genérica `'track'` — `pageParams.trackId` — renderiza `TrackPage`
  para qualquer trilha (incluindo, se quiser, a própria IA por esse caminho
  alternativo). Nenhuma rota nova precisa ser adicionada em `App.tsx` por
  trilha criada.

### `Home.tsx`

- Seção "Suas trilhas": passa a iterar `TRACKS` dinamicamente (hoje renderiza
  2 `TrackPoster` fixos — `stackTrack`/`aiTrack`). `onOpen` roteia por
  `track.id`: `'stack'` → `'tech-path'`, `'ai'` → `'ai-track'`, qualquer outro
  → `'track'` com `trackId` no param.
- Seção de pilares: generaliza para iterar as trilhas presentes em `PILLARS`
  (hoje é só a seção "Pilares — Engenharia de IA" fixa) e renderizar um bloco
  "Pilares — {track.name}" por trilha, reaproveitando `PillarCard`.

### `TechPath.tsx`

Sem mudanças — continua exclusivo da trilha `'stack'` (7 tecnologias fixas em
`TECH_MAP`). Trilhas novas nunca passam por esse componente.

## Skill: `.claude/skills/nova-trilha/SKILL.md`

Processo executado sempre que o usuário fornecer conteúdo para uma trilha
nova (texto colado, link, arquivo local, ou URL de repositório GitHub):

1. **Entender o conteúdo**
   - Texto/arquivo fornecido diretamente: ler com `Read`.
   - Link: extrair com a skill `firecrawl-scrape` (ou `firecrawl-crawl` se for
     documentação com múltiplas páginas).
   - Repositório GitHub: `git clone` em `scratchpad/`; ler `README`,
     `package.json`, estrutura de código; rodar instalação/build/scripts do
     repo automaticamente quando isso ajudar a entender ou demonstrar o
     conteúdo (ex: `npm install`, `npm run build`) — sempre contido na pasta
     temporária, nunca com privilégios elevados, nunca comandos destrutivos.

2. **Estruturar a trilha**
   - Definir `id` (kebab-case), `name`, `tagline`, `color`/`gradient` (nova
     entrada em `TRACKS`).
   - Quebrar o conteúdo em 3–5 pilares (`PillarMeta` com `track` apontando pra
     essa trilha), nomeados a partir da estrutura real do conteúdo — não os
     4 nomes fixos da trilha IA.
   - Alocar aulas por pilar seguindo progressão Iniciante → Intermediário →
     Avançado (mesmo padrão de tempo estimado de `aiLessons.ts`: Iniciante
     ~25–35min, Intermediário ~35–50min, Avançado ~45–55min).
   - Escrever o conteúdo de cada aula em markdown pt-br seguindo o tom já
     estabelecido em `aiLessons.ts`: títulos com `#`/`##`, tabelas
     comparativas, blocos de código quando aplicável, callouts `>` para
     regras práticas/intuições, seção final "Próximos passos" linkando pra
     próxima aula do pilar.
   - `codeTemplate`/`codeSolution` são opcionais — só fazem sentido quando a
     trilha é sobre uma tecnologia/linguagem editável (mesmo critério do
     padrão atual da trilha `'stack'`).

3. **Gerar quizzes** — 3 perguntas por aula em `quizzes.ts`, mesmo formato
   (`prompt`, 4 `options`, `correctIndex`, `explanation`).

4. **Buscar vídeo-aulas reais do YouTube em pt-br** — busca na web (sem API
   key) pelo tópico de cada aula + "pt-br"/"tutorial"; extrair `youtubeId` a
   partir da URL real encontrada, `title`, `creator` (canal) e duração
   estimada. Nunca inventar `youtubeId` ou metadados — se não achar um vídeo
   pt-br adequado, usar o melhor disponível e sinalizar no resumo final para
   revisão manual (o app já suporta troca de vídeo em runtime via
   `VideoEmbed`).

5. **Aplicar no código**
   - Criar `src/data/<trackId>Lessons.ts`.
   - Editar `lessons.ts`: adicionar literal em `Technology` (se novo), importar
     e mesclar o array de aulas da trilha nova.
   - Editar `tracks.ts`: adicionar literal em `TrackId`, nova entrada em
     `TRACKS`, novas entradas em `PILLARS`.
   - Editar `quizzes.ts`: adicionar entradas em `lessonQuizzes`.

6. **Verificar**
   - Rodar typecheck/build (`npm run build` ou equivalente).
   - Conferir que não há `id` de lesson duplicado.
   - Conferir que toda aula da trilha nova tem quiz (3 perguntas) e pelo menos
     1 vídeo com `youtubeId` de 11 caracteres válido.
   - Reportar resumo (nome da trilha, nº de pilares, nº de aulas, fontes
     usadas, vídeos encontrados vs. pendentes de revisão) antes de considerar
     concluído. Commit continua exigindo aprovação explícita do usuário
     (política padrão do projeto).

## Documentação de referência: `docs/trilhas-pattern.md`

Documento legível por humano (não executável) cobrindo:

- Estrutura de dados (`Lesson`, `YoutubeVideo`, `TrackMeta`, `PillarMeta`,
  `LessonQuiz`/`QuizQuestion`) com o significado de cada campo.
- Convenções de conteúdo: tom pt-br, estrutura de markdown (títulos, tabelas,
  code blocks, callouts, seção "Próximos passos").
- Convenções de dificuldade/tempo estimado por nível.
- Convenções de quiz (3 perguntas/aula, 4 alternativas, explicação).
- Convenções de pilares (3–5 por trilha, progressão, lock sequencial) e de
  vídeos (busca real, nunca fabricar metadados).

Esse doc é a referência "para humano ler"; a skill em
`.claude/skills/nova-trilha/SKILL.md` é a versão executável do mesmo padrão.

## Fora de escopo

- Generalizar o diagnóstico de 12 perguntas para trilhas novas — continua
  exclusivo da trilha IA.
- Qualquer UI de "criar trilha" dentro do próprio app (formulário, etc.) — a
  criação acontece via conversa com o Claude Code usando a skill.
- YouTube Data API — a busca de vídeos usa busca na web, sem chave de API.

## Verificação

- `npm run build` (ou `tsc --noEmit` + `vite build`) passa sem erros depois da
  generalização de `AITrackPage`/`Home`/`App`.
- Trilha IA continua funcionando exatamente como hoje (diagnóstico, accordion,
  progresso) — regressão zero.
- Criar uma trilha de teste ponta a ponta usando a skill nova (conteúdo
  simples, ex: um README curto) e confirmar que aparece no Home, abre via
  `TrackPage`, tem aulas com quiz e vídeo, sem editar nenhum componente à mão.
