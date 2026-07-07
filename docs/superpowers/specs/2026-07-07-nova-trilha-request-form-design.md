# Formulário "Criar nova trilha" (fila de pedidos)

## Contexto

O Stack Learning ganhou recentemente a capacidade de gerar trilhas completas
a partir de conteúdo do usuário (skill `.claude/skills/nova-trilha`,
documentada em `docs/trilhas-pattern.md`), demonstrada na criação da trilha
"Dev Completo via Open Source". Até agora esse processo começa colando o
conteúdo direto na conversa com o Claude Code.

O pedido deste trabalho é dar acesso a esse processo por um botão no próprio
app: **"Criar nova trilha"**, abrindo uma interface para anexar fontes (texto,
links de site/vídeo/repositório, arquivos MD/PDF) e um prompt de instrução.

**Restrição de arquitetura que define o design:** o Stack Learning é uma SPA
estática (Vite) sem backend próprio — só Supabase para auth e progresso
(`user_progress`, `quiz_results`). Não há função serverless, não há acesso a
LLM em produção, e o app não builda/redeploya a si mesmo. A geração de
conteúdo real (buscar fontes, escrever aulas, achar vídeos, editar os
arquivos de dados, buildar) **continua sendo feita pelo Claude Code**, como
já é hoje — o que muda é *como o pedido chega*: em vez de colado no chat,
fica registrado numa fila que o Claude Code lê e processa.

## Fora de escopo

- Geração automática sem intervenção humana (exigiria backend com LLM,
  gerenciamento de custo/chave de API, e abrir mão da revisão de qualidade
  que o processo manual garante hoje). Ver spec anterior
  (`2026-07-04-trilha-generation-pattern-design.md`) para o raciocínio
  completo por trás dessa decisão.
- Sistema de permissões/roles genérico — só existe um admin (o dono do
  projeto), então a checagem de acesso é direta por e-mail, sem tabela de
  roles nova.
- Notificações (e-mail, push) quando um pedido é concluído — fora de escopo
  desta primeira versão.

## Modelo de dados (Supabase)

### Tabela `trilha_requests`

```sql
CREATE TABLE trilha_requests (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_by  UUID REFERENCES auth.users(id) NOT NULL,
  title       TEXT NOT NULL,
  prompt      TEXT NOT NULL,
  sources     JSONB NOT NULL DEFAULT '[]',
  status      TEXT NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'in_progress', 'done', 'failed')),
  track_id    TEXT,
  notes       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);
```

- `sources`: array de objetos `{ type: 'url' | 'file', value: string, label?: string }`.
  Para `type: 'file'`, `value` é o path no Storage (não a URL pública).
- `track_id`: preenchido manualmente (por mim, via Supabase) quando a trilha
  é criada — vira o link "Ver trilha" na listagem.
- `notes`: espaço livre para eu registrar observações ao concluir/falhar um
  pedido (ex: "2 vídeos pendentes de revisão manual").

### Bucket de Storage `trilha-sources`

Arquivos enviados no formulário (MD/PDF) sobem para
`trilha-sources/<request-id>/<filename>` antes do INSERT em `trilha_requests`.
Bucket privado — sem leitura pública.

### RLS

Só o admin (identificado pelo e-mail, igual ao padrão que o projeto já usa em
`user_progress`/`quiz_results` mas com e-mail fixo em vez de `auth.uid()`)
pode ler, criar ou atualizar linhas em `trilha_requests`, e ler/escrever no
bucket `trilha-sources`. O e-mail do admin é `diogomenezesteo@gmail.com`:

```sql
ALTER TABLE trilha_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "só admin" ON trilha_requests
  FOR ALL USING (auth.jwt() ->> 'email' = 'diogomenezesteo@gmail.com');
```

O mesmo e-mail deve ser usado no front (`Header.tsx`, guards de rota em
`App.tsx`) e nas policies do bucket `trilha-sources` — para evitar repetir a
string em vários arquivos, extrair para uma constante `ADMIN_EMAIL` em
`src/lib/`.

(Storage policies seguem o mesmo padrão, comparando `auth.jwt() ->> 'email'`.)

## Páginas e rotas

### `src/pages/NovaTrilha.tsx`

Formulário com:
- Campo `título` (texto curto, obrigatório) — identifica o pedido na listagem.
- Campo `prompt` (textarea, obrigatório) — instrução livre, mesmo espírito do
  prompt usado para gerar a trilha "Dev Completo via Open Source".
- Lista de fontes, adicionadas uma a uma: colar uma URL (site, vídeo,
  repositório — sem categorização por tipo, o Claude Code identifica o tipo
  ao processar) ou fazer upload de um arquivo (`.md`/`.pdf`). Cada fonte
  adicionada aparece numa lista com botão de remover.
- Botão "Enviar pedido": sobe arquivos pendentes pro Storage, monta o array
  `sources`, insere a linha em `trilha_requests` com `status: 'pending'`, e
  redireciona para `TrilhaRequests`.

### `src/pages/TrilhaRequests.tsx`

Lista todos os pedidos (mais recentes primeiro): título, badge de status
(`Pendente` / `Em andamento` / `Concluído` / `Falhou`, com cores distintas
seguindo o design system de `Badge.tsx`), data de criação, fontes enviadas
(resumo — contagem + primeiros títulos/URLs). Quando `status === 'done'` e
`track_id` está preenchido, mostra um botão "Ver trilha" que chama
`onNavigate('track', { trackId })` (ou `'ai-track'`/`'tech-path'` se algum
dia o `track_id` for `'ai'`/`'stack'`, mas na prática pedidos novos sempre
geram trilhas independentes). Um botão "Novo pedido" no topo leva para
`NovaTrilha`.

### `App.tsx`

Duas entradas novas no union `Page` — `'nova-trilha'` e `'trilha-requests'` —
e dois `case` em `renderPage()`, cada um envolvido num guard simples: se
`user?.email` não bater com o e-mail do admin, `onNavigate('home')` em vez de
renderizar a página (mesma checagem usada na RLS, mantendo consistência
front/back — a RLS é o que impede acesso real aos dados; o guard no
front é só para não expor a UI a quem não deveria vê-la).

### `Header.tsx`

Botão "Criar nova trilha" (ícone + texto) visível só quando `user?.email`
bate com o e-mail do admin — navega para `'nova-trilha'`. Ao lado, um
ícone/link para `'trilha-requests'` (a listagem), também admin-only.

## Fluxo completo

```
1. Você clica "Criar nova trilha" no Header (só visível pra você)
2. Preenche título + prompt + adiciona fontes (URLs e/ou upload de arquivos)
3. Envia → arquivos sobem pro Storage → linha criada em trilha_requests (pending)
4. Você é redirecionado pra "Pedidos de trilha", vê o pedido como "Pendente"
5. Numa sessão com o Claude Code, você pede pra eu processar a fila:
   - Leio trilha_requests where status = 'pending'
   - Baixo/leio os arquivos do Storage, sigo os links, executo a skill nova-trilha
   - Ao concluir: build + testes + commit (com sua aprovação, como sempre)
   - Atualizo a linha: status = 'done', track_id = '<id da trilha criada>'
6. Você volta em "Pedidos de trilha" e vê "Concluído" com o botão "Ver trilha"
```

## Verificação

- Migração SQL aplicada sem erros; tabela e bucket criados com RLS ativa.
- Login com o e-mail do admin: botão "Criar nova trilha" e link "Pedidos de
  trilha" aparecem no Header; formulário salva um pedido de teste
  corretamente (com pelo menos 1 fonte de URL e 1 arquivo).
- Login com outro e-mail (ou deslogado): botão/rotas não aparecem; tentativa
  de acesso direto à rota redireciona pra Home; tentativa de leitura/escrita
  direta na tabela via client Supabase falha por RLS.
- Marcar manualmente um pedido de teste como `done` com um `track_id` válido
  e confirmar que o botão "Ver trilha" navega corretamente.
