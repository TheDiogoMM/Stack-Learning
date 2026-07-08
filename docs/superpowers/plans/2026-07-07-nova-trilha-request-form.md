# Formulário "Criar nova trilha" — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adicionar um botão admin-only "Criar nova trilha" que abre um formulário para anexar fontes (links e arquivos MD/PDF) e um prompt, salvando o pedido numa fila (`trilha_requests` no Supabase) que é processada manualmente depois via Claude Code — sem nenhuma geração automática em produção.

**Architecture:** Nova tabela + bucket de Storage no Supabase (RLS restrita ao e-mail do admin), um módulo `src/lib/trilhaRequests.ts` encapsulando as chamadas ao Supabase, duas páginas novas (`NovaTrilha`, `TrilhaRequests`) roteadas via o padrão de navegação por estado já existente em `App.tsx`, e dois botões admin-only no `Header.tsx`.

**Tech Stack:** React 19 + TypeScript, Supabase (Postgres + Storage + Auth), Vitest.

---

## Spec de referência

`docs/superpowers/specs/2026-07-07-nova-trilha-request-form-design.md`

## Arquivos afetados

- Criar: `supabase/migrations/2026-07-07_trilha_requests.sql`
- Criar: `src/lib/admin.ts`
- Criar: `src/lib/admin.test.ts`
- Criar: `src/lib/trilhaRequests.ts`
- Criar: `src/pages/NovaTrilha.tsx`
- Criar: `src/pages/TrilhaRequests.tsx`
- Modificar: `src/App.tsx`
- Modificar: `src/components/Header.tsx`

---

### Task 1: `src/lib/admin.ts` — checagem de admin (TDD)

**Files:**
- Create: `src/lib/admin.ts`
- Test: `src/lib/admin.test.ts`

- [ ] **Step 1: Escrever o teste que falha**

Criar `src/lib/admin.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { ADMIN_EMAIL, isAdmin } from './admin';

describe('isAdmin', () => {
  it('retorna true para o e-mail do admin', () => {
    expect(isAdmin(ADMIN_EMAIL)).toBe(true);
  });

  it('retorna false para outro e-mail', () => {
    expect(isAdmin('outra-pessoa@example.com')).toBe(false);
  });

  it('retorna false para null ou undefined', () => {
    expect(isAdmin(null)).toBe(false);
    expect(isAdmin(undefined)).toBe(false);
  });
});
```

- [ ] **Step 2: Rodar o teste e confirmar que falha**

Run: `npm run test -- admin.test.ts`
Expected: FAIL — `Cannot find module './admin'` (o arquivo ainda não existe).

- [ ] **Step 3: Criar `src/lib/admin.ts`**

```ts
export const ADMIN_EMAIL = 'diogomenezesteo@gmail.com';

export function isAdmin(email: string | null | undefined): boolean {
  return email === ADMIN_EMAIL;
}
```

- [ ] **Step 4: Rodar o teste e confirmar que passa**

Run: `npm run test -- admin.test.ts`
Expected: PASS (3 testes)

- [ ] **Step 5: Commit**

```bash
git add src/lib/admin.ts src/lib/admin.test.ts
git commit -m "feat: adicionar checagem de admin (isAdmin/ADMIN_EMAIL)"
```

---

### Task 2: Migração Supabase — tabela `trilha_requests` + bucket de Storage

**Files:**
- Create: `supabase/migrations/2026-07-07_trilha_requests.sql`

- [ ] **Step 1: Criar o arquivo de migração**

```sql
-- Trilha requests: fila de pedidos de trilhas novas, criados pelo formulário
-- "Criar nova trilha" (admin-only) e processados manualmente via Claude Code.

CREATE TABLE IF NOT EXISTS trilha_requests (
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

ALTER TABLE trilha_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "só admin" ON trilha_requests;
CREATE POLICY "só admin" ON trilha_requests
  FOR ALL USING (auth.jwt() ->> 'email' = 'diogomenezesteo@gmail.com');

-- Bucket de Storage para os arquivos anexados aos pedidos (MD/PDF)
INSERT INTO storage.buckets (id, name, public)
VALUES ('trilha-sources', 'trilha-sources', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "só admin lê trilha-sources" ON storage.objects;
CREATE POLICY "só admin lê trilha-sources" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'trilha-sources'
    AND auth.jwt() ->> 'email' = 'diogomenezesteo@gmail.com'
  );

DROP POLICY IF EXISTS "só admin envia trilha-sources" ON storage.objects;
CREATE POLICY "só admin envia trilha-sources" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'trilha-sources'
    AND auth.jwt() ->> 'email' = 'diogomenezesteo@gmail.com'
  );
```

- [ ] **Step 2: Aplicar a migração**

Primeiro confirme se você tem acesso à ferramenta MCP do Supabase conectada
ao projeto certo:

Run: `mcp__supabase__list_tables` (ou a ferramenta equivalente disponível)
Expected: a lista inclui `user_progress` e `quiz_results` (tabelas já
existentes neste projeto) — isso confirma que é o projeto Supabase certo.

- Se a lista bater (mesmo projeto): rode `mcp__supabase__apply_migration`
  com o conteúdo do arquivo criado no Step 1.
- Se a ferramenta MCP não estiver disponível, ou listar tabelas de outro
  projeto: **não tente aplicar por conta própria**. Reporte no seu status
  final que a migração precisa ser aplicada manualmente pelo usuário via
  SQL Editor do painel do Supabase, apontando para o arquivo criado no
  Step 1.

- [ ] **Step 3: Verificar a migração (se aplicada via MCP)**

Run: `mcp__supabase__list_tables`
Expected: `trilha_requests` aparece na lista.

- [ ] **Step 4: Commit**

```bash
git add supabase/migrations/2026-07-07_trilha_requests.sql
git commit -m "feat: adicionar tabela trilha_requests e bucket trilha-sources"
```

---

### Task 3: `src/lib/trilhaRequests.ts` — camada de acesso ao Supabase

**Files:**
- Create: `src/lib/trilhaRequests.ts`

- [ ] **Step 1: Criar o arquivo**

```ts
import { supabase } from '@/lib/supabase';

export type TrilhaRequestStatus = 'pending' | 'in_progress' | 'done' | 'failed';

export interface TrilhaRequestSource {
  type: 'url' | 'file';
  value: string;
  label?: string;
}

export interface TrilhaRequest {
  id: string;
  created_by: string;
  title: string;
  prompt: string;
  sources: TrilhaRequestSource[];
  status: TrilhaRequestStatus;
  track_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export async function listTrilhaRequests(): Promise<TrilhaRequest[]> {
  const { data, error } = await supabase
    .from('trilha_requests')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as TrilhaRequest[];
}

export async function uploadTrilhaSourceFile(requestId: string, file: File): Promise<string> {
  const path = `${requestId}/${file.name}`;
  const { error } = await supabase.storage.from('trilha-sources').upload(path, file, { upsert: false });
  if (error) throw error;
  return path;
}

export async function createTrilhaRequest(input: {
  id: string;
  userId: string;
  title: string;
  prompt: string;
  sources: TrilhaRequestSource[];
}): Promise<void> {
  const { error } = await supabase.from('trilha_requests').insert({
    id: input.id,
    created_by: input.userId,
    title: input.title,
    prompt: input.prompt,
    sources: input.sources,
    status: 'pending',
  });
  if (error) throw error;
}
```

Nota: este módulo só encapsula chamadas de rede ao Supabase (sem lógica pura
para testar) — segue o mesmo padrão de `src/hooks/useAuth.ts` e
`src/providers/QuizProvider.tsx`, que também não têm testes automatizados
por serem código de integração, não lógica pura. A verificação deste módulo
acontece via teste manual na Task 6.

- [ ] **Step 2: Rodar o build para confirmar que compila**

Run: `npm run build`
Expected: build sem erros de tipo.

- [ ] **Step 3: Commit**

```bash
git add src/lib/trilhaRequests.ts
git commit -m "feat: adicionar camada de acesso trilhaRequests (Supabase)"
```

---

### Task 4: `src/pages/NovaTrilha.tsx` — formulário de pedido

**Files:**
- Create: `src/pages/NovaTrilha.tsx`

- [ ] **Step 1: Criar o arquivo**

```tsx
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { createTrilhaRequest, uploadTrilhaSourceFile, type TrilhaRequestSource } from '@/lib/trilhaRequests';
import Button from '@/components/ds/Button';
import Icon from '@/components/ds/Icon';

interface Props {
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

interface PendingSource {
  type: 'url' | 'file';
  value: string;
  file?: File;
}

export default function NovaTrilha({ onNavigate }: Props) {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [sources, setSources] = useState<PendingSource[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addUrlSource() {
    const value = urlInput.trim();
    if (!value) return;
    setSources((s) => [...s, { type: 'url', value }]);
    setUrlInput('');
  }

  function addFileSource(file: File) {
    setSources((s) => [...s, { type: 'file', value: file.name, file }]);
  }

  function removeSource(index: number) {
    setSources((s) => s.filter((_, i) => i !== index));
  }

  async function handleSubmit() {
    if (!user) return;
    if (!title.trim() || !prompt.trim() || sources.length === 0) {
      setError('Preencha título, prompt e adicione pelo menos 1 fonte.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const requestId = crypto.randomUUID();
      const finalSources: TrilhaRequestSource[] = [];
      for (const s of sources) {
        if (s.type === 'file' && s.file) {
          const path = await uploadTrilhaSourceFile(requestId, s.file);
          finalSources.push({ type: 'file', value: path, label: s.file.name });
        } else {
          finalSources.push({ type: 'url', value: s.value });
        }
      }
      await createTrilhaRequest({
        id: requestId,
        userId: user.id,
        title: title.trim(),
        prompt: prompt.trim(),
        sources: finalSources,
      });
      onNavigate('trilha-requests');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar o pedido.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ padding: 'var(--space-8) var(--space-6)', maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ fontFamily: 'var(--font-brand)', fontSize: 'var(--text-h1)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
        Criar nova trilha
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-body)', marginBottom: 'var(--space-6)' }}>
        Anexe fontes (links, arquivos) e um prompt de instrução. O pedido entra na fila em{' '}
        <button onClick={() => onNavigate('trilha-requests')} style={linkStyle}>Pedidos de trilha</button>.
      </p>

      <label style={labelStyle}>Título</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Ex: Trilha sobre Kubernetes"
        style={inputStyle}
      />

      <label style={labelStyle}>Prompt / instrução</label>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Descreva o que a trilha deve cobrir, como sequenciar o conteúdo, etc."
        rows={6}
        style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
      />

      <label style={labelStyle}>Fontes</label>
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
        <input
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addUrlSource(); } }}
          placeholder="Cole um link (site, vídeo, repositório...)"
          style={{ ...inputStyle, flex: 1, marginBottom: 0 }}
        />
        <Button variant="outline" size="md" onClick={addUrlSource}>Adicionar link</Button>
        <label style={fileButtonStyle}>
          Anexar arquivo
          <input
            type="file"
            accept=".md,.pdf"
            style={{ display: 'none' }}
            onChange={(e) => { const f = e.target.files?.[0]; if (f) addFileSource(f); e.target.value = ''; }}
          />
        </label>
      </div>

      {sources.length > 0 && (
        <ul style={{ listStyle: 'none', marginBottom: 'var(--space-6)', padding: 0 }}>
          {sources.map((s, i) => (
            <li key={i} style={sourceItemStyle}>
              <Icon name={s.type === 'file' ? 'code' : 'external'} size={16} color="var(--text-muted)" />
              <span style={{ flex: 1, color: 'var(--text-primary)', fontSize: 'var(--text-sm)', wordBreak: 'break-all' }}>{s.value}</span>
              <button onClick={() => removeSource(i)} aria-label="Remover fonte" style={iconBtnStyle}>
                <Icon name="x" size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <p style={{ color: '#e74c3c', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)' }}>{error}</p>}

      <Button variant="primary" size="lg" onClick={handleSubmit} disabled={submitting}>
        {submitting ? 'Enviando...' : 'Enviar pedido'}
      </Button>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block', color: 'var(--text-primary)', fontSize: 'var(--text-sm)', fontWeight: 600,
  marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)',
};
const inputStyle: React.CSSProperties = {
  width: '100%', background: 'var(--surface-card)', border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: '10px 14px',
  fontSize: 'var(--text-body)', outline: 'none', boxSizing: 'border-box', marginBottom: 'var(--space-2)',
};
const linkStyle: React.CSSProperties = {
  background: 'none', border: 'none', color: 'var(--accent-secondary)', cursor: 'pointer',
  textDecoration: 'underline', fontSize: 'inherit', padding: 0,
};
const fileButtonStyle: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  padding: '10px 18px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-strong)',
  color: 'var(--text-primary)', fontFamily: 'var(--font-brand)', fontWeight: 600,
  fontSize: 'var(--text-body)', cursor: 'pointer', whiteSpace: 'nowrap',
};
const sourceItemStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
  padding: '8px 0', borderBottom: '1px solid var(--border-default)',
};
const iconBtnStyle: React.CSSProperties = {
  background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4,
};
```

- [ ] **Step 2: Rodar o build**

Run: `npm run build`
Expected: build sem erros de tipo.

- [ ] **Step 3: Commit**

```bash
git add src/pages/NovaTrilha.tsx
git commit -m "feat: adicionar formulário NovaTrilha"
```

---

### Task 5: `src/pages/TrilhaRequests.tsx` — listagem de pedidos

**Files:**
- Create: `src/pages/TrilhaRequests.tsx`

- [ ] **Step 1: Criar o arquivo**

```tsx
import { useEffect, useState } from 'react';
import { listTrilhaRequests, type TrilhaRequest, type TrilhaRequestStatus } from '@/lib/trilhaRequests';
import Badge from '@/components/ds/Badge';
import Button from '@/components/ds/Button';
import Icon from '@/components/ds/Icon';

interface Props {
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

const STATUS_LABEL: Record<TrilhaRequestStatus, string> = {
  pending: 'Pendente',
  in_progress: 'Em andamento',
  done: 'Concluído',
  failed: 'Falhou',
};

const STATUS_TONE: Record<TrilhaRequestStatus, 'neutral' | 'intermediate' | 'success' | 'advanced'> = {
  pending: 'neutral',
  in_progress: 'intermediate',
  done: 'success',
  failed: 'advanced',
};

function openTrilha(trackId: string, onNavigate: Props['onNavigate']) {
  if (trackId === 'ai') return onNavigate('ai-track');
  if (trackId === 'stack') return onNavigate('tech-path', { id: 'React 19' });
  return onNavigate('track', { trackId });
}

export default function TrilhaRequests({ onNavigate }: Props) {
  const [requests, setRequests] = useState<TrilhaRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listTrilhaRequests()
      .then(setRequests)
      .catch((err) => setError(err instanceof Error ? err.message : 'Erro ao carregar pedidos.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 'var(--space-8) var(--space-6)', maxWidth: 800, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ fontFamily: 'var(--font-brand)', fontSize: 'var(--text-h1)', fontWeight: 800, color: 'var(--text-primary)' }}>
          Pedidos de trilha
        </h1>
        <Button variant="primary" size="md" onClick={() => onNavigate('nova-trilha')}>
          <Icon name="plus" size={16} /> Novo pedido
        </Button>
      </div>

      {loading && <p style={{ color: 'var(--text-muted)' }}>Carregando...</p>}
      {error && <p style={{ color: '#e74c3c' }}>{error}</p>}
      {!loading && !error && requests.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>Nenhum pedido enviado ainda.</p>
      )}

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', padding: 0 }}>
        {requests.map((r) => (
          <li key={r.id} style={{
            background: 'var(--surface-card)', border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: 'var(--text-h3)', fontWeight: 700, marginBottom: 4 }}>
                  {r.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-xs)' }}>
                  {new Date(r.created_at).toLocaleDateString('pt-BR')} · {r.sources.length} fonte{r.sources.length === 1 ? '' : 's'}
                </p>
              </div>
              <Badge tone={STATUS_TONE[r.status]}>{STATUS_LABEL[r.status]}</Badge>
            </div>

            {r.notes && (
              <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-3)' }}>
                {r.notes}
              </p>
            )}

            {r.status === 'done' && r.track_id && (
              <Button variant="outline" size="sm" onClick={() => openTrilha(r.track_id!, onNavigate)} style={{ marginTop: 'var(--space-4)' }}>
                Ver trilha
              </Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

- [ ] **Step 2: Rodar o build**

Run: `npm run build`
Expected: build sem erros de tipo.

- [ ] **Step 3: Commit**

```bash
git add src/pages/TrilhaRequests.tsx
git commit -m "feat: adicionar listagem TrilhaRequests"
```

---

### Task 6: Ligar tudo em `App.tsx` e `Header.tsx`

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/Header.tsx`

- [ ] **Step 1: Editar `src/App.tsx`**

Adicionar o import de `isAdmin` (perto dos outros imports, linha 3):

```ts
import { isAdmin } from '@/lib/admin';
```

Adicionar os dois lazy imports (junto aos outros, após a linha do `SetPassword`):

```ts
const NovaTrilha        = lazy(() => import('@/pages/NovaTrilha'));
const TrilhaRequests    = lazy(() => import('@/pages/TrilhaRequests'));
```

Atualizar o union `Page`:

```ts
type Page =
  | 'home' | 'login' | 'register' | 'profile' | 'lesson' | 'tech-path'
  | 'ai-track' | 'track' | 'ai-lesson' | 'diagnostic' | 'diagnostic-result' | 'set-password'
  | 'nova-trilha' | 'trilha-requests';
```

No `renderPage()`, adicionar dois `case` novos (antes do `default`):

```tsx
case 'nova-trilha':        return isAdmin(user?.email) ? <NovaTrilha onNavigate={navigate} /> : <Home onNavigate={navigate} />;
case 'trilha-requests':    return isAdmin(user?.email) ? <TrilhaRequests onNavigate={navigate} /> : <Home onNavigate={navigate} />;
```

- [ ] **Step 2: Editar `src/components/Header.tsx`**

Trocar o import do topo:

```tsx
import { memo, useState } from 'react';
import Logo from '@/components/ds/Logo';
import Icon from '@/components/ds/Icon';
```

por:

```tsx
import { memo, useState } from 'react';
import Logo from '@/components/ds/Logo';
import Icon from '@/components/ds/Icon';
import { useAuth } from '@/hooks/useAuth';
import { isAdmin } from '@/lib/admin';
```

Dentro do componente, logo após `const [open, setOpen] = useState(false);`, adicionar:

```tsx
const { user } = useAuth();
```

O grupo de botões da direita hoje é exatamente este bloco:

```tsx
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        <button aria-label="Perfil" onClick={() => onNavigate('profile')} style={iconBtn}>
          <Icon name="user" size={22} />
        </button>
        <button aria-label="Menu" className="only-mobile" onClick={() => setOpen((o) => !o)} style={iconBtn}>
          <Icon name={open ? 'x' : 'menu'} size={22} />
        </button>
      </div>
```

Substituir por (dois botões admin-only inseridos antes do botão "Perfil"):

```tsx
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        {isAdmin(user?.email) && (
          <>
            <button aria-label="Criar nova trilha" onClick={() => onNavigate('nova-trilha')} style={iconBtn}>
              <Icon name="plus" size={22} />
            </button>
            <button aria-label="Pedidos de trilha" onClick={() => onNavigate('trilha-requests')} style={iconBtn}>
              <Icon name="layers" size={22} />
            </button>
          </>
        )}
        <button aria-label="Perfil" onClick={() => onNavigate('profile')} style={iconBtn}>
          <Icon name="user" size={22} />
        </button>
        <button aria-label="Menu" className="only-mobile" onClick={() => setOpen((o) => !o)} style={iconBtn}>
          <Icon name={open ? 'x' : 'menu'} size={22} />
        </button>
      </div>
```

- [ ] **Step 3: Rodar build e testes**

Run: `npm run build && npm run test`
Expected: build sem erros; todos os testes (incluindo os 3 novos de `admin.test.ts`) passam.

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx src/components/Header.tsx
git commit -m "feat: ligar formulário de nova trilha nas rotas e no Header (admin-only)"
```

---

### Task 7: Verificação final

**Files:** nenhum (apenas verificação)

- [ ] **Step 1: Rodar a suíte completa**

Run: `npm run build && npm run test`
Expected: build sem erros de tipo; todos os testes passam.

- [ ] **Step 2: Smoke test manual**

Run: `npm run dev`

No navegador, logado com o e-mail `diogomenezesteo@gmail.com`:
1. Confirmar que os ícones "Criar nova trilha" (➕) e "Pedidos de trilha"
   aparecem no Header, ao lado do ícone de Perfil.
2. Clicar em "Criar nova trilha" → preencher título, prompt, adicionar 1
   fonte por link e 1 fonte por upload de arquivo (`.md` ou `.pdf`
   qualquer) → enviar. Confirmar redirecionamento para "Pedidos de trilha"
   e que o pedido aparece na lista com badge "Pendente".
3. Confirmar no painel do Supabase (Table Editor → `trilha_requests`) que a
   linha foi criada com os campos corretos, e no Storage (`trilha-sources`)
   que o arquivo foi enviado para `<request-id>/<nome-do-arquivo>`.
4. Deslogar (ou usar outra conta, se tiver uma de teste): confirmar que os
   dois ícones não aparecem no Header, e que navegar manualmente para essas
   páginas (se houver como forçar via estado) renderiza a Home em vez do
   formulário.

- [ ] **Step 3: Reportar resultado**

Resumir para o usuário: build/test OK, fluxo de criação de pedido testado
ponta a ponta, confirmação de que o acesso é restrito ao admin. Se a
migração do Task 2 não pôde ser aplicada automaticamente, lembrar o usuário
de rodá-la manualmente antes de considerar a feature pronta para uso.
