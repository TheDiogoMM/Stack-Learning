---
name: nova-trilha
description: Use when the user provides new content (pasted text, a link, a local file, or a GitHub repo URL) and wants a complete new trilha (learning track) created for Stack Learning — generates pillars, lessons with pt-br markdown content, 3-question quizzes per lesson, and real pt-br YouTube videos, then wires everything into the app's data files.
---

# Nova trilha — gerar trilha completa a partir de conteúdo

Processo para transformar qualquer conteúdo fornecido pelo usuário em uma
trilha completa do Stack Learning, seguindo o padrão documentado em
`docs/trilhas-pattern.md`. Cada trilha nova é sempre **independente** (próprio
`TrackId`, cor, poster) e sempre usa **pilares adaptativos** (3–5 módulos
derivados do conteúdo real — nunca os 4 nomes fixos da trilha IA). O
diagnóstico de 12 perguntas é exclusivo da trilha IA e nunca é gerado aqui.

## 1. Entender o conteúdo

- **Texto colado ou arquivo local**: ler diretamente com `Read`.
- **Link**: extrair com a skill `firecrawl-scrape` (ou `firecrawl-crawl` se
  for documentação com múltiplas páginas relevantes).
- **Repositório GitHub**: `git clone` no diretório de scratchpad da sessão
  (fora do repositório do projeto — nunca crie uma pasta `scratchpad/` dentro
  de `Stack Learning/`); ler `README`, `package.json`/manifestos equivalentes
  e a estrutura de código; rodar instalação/build/scripts do repo clonado
  quando isso ajudar a entender ou demonstrar o conteúdo (ex: `npm install`,
  `npm run build`) — sempre contido na pasta temporária, nunca com
  privilégios elevados, nunca comandos destrutivos ou que afetem algo fora
  dessa pasta.

Se o conteúdo for raso demais para 3+ pilares com aulas reais, avise o
usuário e pergunte se ele quer complementar antes de gerar a trilha.

## 2. Estruturar a trilha

1. Definir `id` (kebab-case, curto), `name`, `tagline`, `color` e `gradient`
   (nova entrada em `TRACKS`, `src/data/tracks.ts`).
2. Quebrar o conteúdo em 3 a 5 pilares, nomeados a partir da estrutura real
   do material (não reaproveitar "Fundamentos/Integração/Autonomia/Produção"
   como nomes genéricos — só usar esses nomes se o conteúdo realmente for
   sobre engenharia de IA e for uma continuação da trilha existente, o que
   não é o caso padrão).
3. Para cada pilar, alocar aulas com progressão Iniciante → Intermediário →
   Avançado, com tempo estimado seguindo a tabela de `docs/trilhas-pattern.md`
   (Iniciante 25–35min, Intermediário 35–50min, Avançado 45–55min).
4. Escrever o `content` de cada aula em markdown pt-br seguindo o tom
   estabelecido em `src/data/aiLessons.ts`: títulos `#`/`##`, tabelas
   comparativas, blocos de código quando aplicável, callouts `>` para
   regras práticas, seção final "Próximos passos".
5. Incluir `codeTemplate`/`codeSolution` apenas se a trilha for sobre uma
   tecnologia/linguagem editável (mesmo critério da trilha `stack`).

## 3. Gerar quizzes

Para cada aula, escrever exatamente 3 perguntas em `src/data/quizzes.ts`
(`lessonQuizzes[lessonId]`), no formato `QuizQuestion` (4 alternativas,
`correctIndex`, `explanation` em pt-br justificando a resposta certa).

## 4. Buscar vídeo-aulas reais do YouTube em pt-br

Para cada aula, buscar na web (WebSearch/firecrawl-search) pelo tópico +
"pt-br"/"tutorial"/"aula". Extrair da URL real encontrada:
`youtubeId` (11 caracteres), `title`, `creator` (canal) e duração estimada em
minutos. **Nunca inventar `youtubeId` ou metadados.** Se não achar um vídeo
pt-br adequado para alguma aula, usar o melhor disponível e listar essa aula
como "vídeo pendente de revisão" no resumo final — o app já suporta troca do
vídeo em runtime (`src/components/VideoEmbed.tsx`), então isso não bloqueia a
criação da trilha.

## 5. Aplicar no código

1. Criar `src/data/<trackId>Lessons.ts` (mesmo padrão de
   `src/data/aiLessons.ts`): seeds de título/dificuldade/tempo por pilar +
   conteúdo real em markdown por lesson id, exportando um array de `Lesson[]`.
2. Editar `src/data/lessons.ts`:
   - Adicionar o novo literal em `Technology` (se a trilha usa um nome de
     tecnologia que ainda não existe no union).
   - Adicionar o novo literal em `TrackId`.
   - Importar o array da trilha nova e adicioná-lo à linha `allLessons`
     (mesmo padrão do merge de `aiLessons`): `export const allLessons:
     Lesson[] = [...lessons, ...aiLessons, ...novaTrilhaLessons];`. **Não**
     mesclar no array `lessons` — esse array continua exclusivo da trilha
     `stack`; todo consumidor relevante (`TrackPage.tsx`, `Home.tsx`,
     `useProgress.ts`) lê `allLessons`, não `lessons`.
   - Nota: `LessonDetail.tsx` usa `getLessonsByTechnology` (que filtra apenas
     `lessons`, não `allLessons`) para calcular o progresso da barra
     lateral — isso é uma limitação pré-existente que também afeta a trilha
     IA hoje, não introduzida por esta skill. Se for corrigir, ajuste
     `getLessonsByTechnology`/`LessonDetail.tsx` para usar `allLessons`, mas
     isso está fora do escopo da criação de uma trilha nova.
3. Editar `src/data/tracks.ts`:
   - Nova entrada em `TRACKS`.
   - Novas entradas em `PILLARS` (uma por pilar da trilha nova, com
     `track: '<trackId>'`).
4. Editar `src/data/quizzes.ts`: novas entradas em `lessonQuizzes`.

**Nenhum componente ou rota precisa ser editado** — `TrackPage.tsx` e
`Home.tsx` já renderizam qualquer trilha presente em `TRACKS`/`PILLARS`
dinamicamente.

## 6. Verificar

1. Rodar `npm run build` e `npm run test` — devem passar sem erros.
2. Conferir que nenhum `id` de lesson se repete em `src/data/lessons.ts`
   (incluindo os arquivos mesclados).
3. Conferir que toda aula da trilha nova tem uma entrada em `lessonQuizzes`
   com 3 perguntas, e pelo menos 1 vídeo com `youtubeId` de 11 caracteres.
4. Reportar um resumo pro usuário: nome da trilha, número de pilares, número
   de aulas, fontes usadas (links/repo), vídeos encontrados vs. pendentes de
   revisão manual.
5. **Não commitar automaticamente** — commit continua exigindo aprovação
   explícita do usuário, como em qualquer outra mudança no projeto.
