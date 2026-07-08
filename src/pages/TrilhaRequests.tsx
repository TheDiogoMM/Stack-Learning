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
