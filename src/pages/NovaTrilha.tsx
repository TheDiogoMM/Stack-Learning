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
        <label style={fileButtonStyle} className="visually-hidden-input-label">
          Anexar arquivo
          <input
            type="file"
            accept=".md,.pdf"
            style={visuallyHiddenStyle}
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
const visuallyHiddenStyle: React.CSSProperties = {
  position: 'absolute', width: 1, height: 1, overflow: 'hidden',
  clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap',
};
