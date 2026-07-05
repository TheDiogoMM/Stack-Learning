# Padrão de trilhas do Stack Learning

Referência humana do padrão de dados e conteúdo usado por todas as trilhas.
A versão executável (o processo que o Claude segue para *criar* uma trilha
nova) está em `.claude/skills/nova-trilha/SKILL.md`.

## Estrutura de dados

### `Lesson` (`src/data/lessons.ts`)

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `id` | `string` | sim | kebab-case, único, prefixado pela trilha (ex: `docker-fundamentos-o-que-e-um-container`) |
| `title` | `string` | sim | título da aula em pt-br |
| `technology` | `Technology` | sim | nome de exibição da tecnologia/trilha (union literal) |
| `difficulty` | `'Iniciante' \| 'Intermediário' \| 'Avançado'` | sim | nível |
| `estimatedTime` | `number` | sim | minutos estimados |
| `order` | `number` | sim | posição global dentro da tecnologia (trilhas sem pilar) |
| `content` | `string` | sim | markdown pt-br completo da aula |
| `codeTemplate` / `codeSolution` | `string` | não | só para trilhas de tecnologia/linguagem editável |
| `youtubeVideos` | `YoutubeVideo[]` | sim | pelo menos 1 vídeo real |
| `prerequisites` | `string[]` | não | ids de aulas pré-requisito |
| `tags` | `string[]` | não | palavras-chave |
| `nextLesson` | `{ id, title }` | não | link pra próxima aula |
| `track` | `TrackId` | sim (para trilhas novas) | a qual trilha a aula pertence |
| `pillar` | `Pillar` (`string`) | sim (para trilhas novas) | nome do módulo/pilar |
| `pillarOrder` | `number` | sim (para trilhas novas) | posição da aula dentro do pilar |

### `YoutubeVideo`

```ts
{ title: string; youtubeId: string; creator: string; duration: number }
```

`youtubeId` é sempre os 11 caracteres reais extraídos da URL do vídeo — nunca
inventado. `creator` é o nome do canal real. `duration` é a duração real em
minutos.

### `TrackMeta` (`src/data/tracks.ts`)

```ts
{ id: TrackId; name: string; tagline: string; color: string; gradient: string }
```

Cada trilha nova é independente: seu próprio `id`, `name`, `tagline`, `color`
e `gradient` (segue o padrão visual de `TRACKS` já existente — cor sólida +
gradiente para o poster).

### `PillarMeta`

```ts
{ id: Pillar; track: TrackId; order: number; color: string; blurb: string }
```

Toda trilha nova define de 3 a 5 pilares (`order` 1..N), cada um com uma cor
distinta e um `blurb` de uma frase.

### `LessonQuiz` / `QuizQuestion` (`src/data/quizzes.ts`)

```ts
{ lessonId: string; questions: QuizQuestion[] } // exatamente 3

{ id: string; prompt: string; options: string[]; correctIndex: number; explanation: string; pillar?: Pillar }
```

`options` sempre tem 4 alternativas. `explanation` é sempre em pt-br e explica
por que a resposta correta está certa. `pillar` é opcional e usado só pelo
diagnóstico de 12 perguntas (fora de escopo aqui — ver seção "Fora de
escopo").

## Convenções de conteúdo (markdown das aulas)

Tom e estrutura seguidos por todas as aulas existentes (ver
`src/data/aiLessons.ts` e `src/data/lessons.ts` como referência):

- Título `# Nome da aula`, seções com `##`.
- Parágrafos diretos, em pt-br, sem enrolação.
- Tabelas comparativas (`| Coluna | Coluna |`) quando há comparação de
  ferramentas/versões/conceitos.
- Blocos de código (` ``` `) para exemplos técnicos.
- Callouts com `>` para regras práticas, intuições ou avisos importantes.
- Seção final **"Próximos passos"** ligando a próxima aula do pilar.

## Convenções de dificuldade / tempo estimado

| Dificuldade | Tempo estimado |
|---|---|
| Iniciante | 25–35 min |
| Intermediário | 35–50 min |
| Avançado | 45–55 min |

## Convenções de pilares

- 3 a 5 pilares por trilha, nomeados a partir da estrutura real do conteúdo
  (não reaproveitar os 4 nomes fixos da trilha IA em trilhas novas).
- Progressão Iniciante → Intermediário → Avançado dentro de cada pilar.
- Pilar N só desbloqueia depois que todas as aulas do pilar N-1 estiverem
  completas (mesmo mecanismo de lock da trilha IA, agora genérico em
  `TrackPage.tsx`).

## Convenções de vídeo

- Sempre buscar um vídeo real em português (busca na web, sem API key).
- Nunca fabricar `youtubeId`, título, canal ou duração.
- Se não achar um vídeo pt-br adequado, usar o melhor disponível e sinalizar
  no resumo da criação da trilha para revisão manual — o app já suporta
  substituição do vídeo em runtime (ver `src/components/VideoEmbed.tsx`).

## Fora de escopo

- O diagnóstico de 12 perguntas (`src/data/quizzes.ts` → `diagnosticQuestions`,
  `src/lib/scoring.ts`) é exclusivo da trilha IA e não é gerado para trilhas
  novas.
- Não existe UI dentro do app para criar trilhas — a criação acontece via
  conversa com o Claude Code usando a skill `nova-trilha`.
