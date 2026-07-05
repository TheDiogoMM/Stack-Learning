import type { Pillar, TrackId } from './lessons';

export interface TrackMeta {
  id: TrackId;
  name: string;
  tagline: string;
  color: string;
  gradient: string;
}

export interface PillarMeta {
  id: Pillar;
  track: TrackId;
  order: number;
  color: string;
  blurb: string;
}

export const TRACKS: TrackMeta[] = [
  {
    id: 'stack',
    name: 'Stack Sketchain',
    tagline: 'Domine o stack de produção: React 19, Next.js, TypeScript, Tailwind, shadcn/ui e Supabase.',
    color: 'var(--accent-primary)',
    gradient: 'var(--brand-gradient)',
  },
  {
    id: 'ai',
    name: 'Engenharia de IA',
    tagline: 'Dos fundamentos de LLMs à produção de agentes autônomos.',
    color: 'var(--color-ai)',
    gradient: 'var(--ai-gradient)',
  },
];

export const PILLARS: PillarMeta[] = [
  { id: 'Fundamentos', track: 'ai', order: 1, color: 'var(--pillar-fundamentos)', blurb: 'LLMs, Transformers, embeddings e context windows.' },
  { id: 'Integração',  track: 'ai', order: 2, color: 'var(--pillar-integracao)',  blurb: 'APIs generativas, prompt engineering, RAG, MCP e function calling.' },
  { id: 'Autonomia',   track: 'ai', order: 3, color: 'var(--pillar-autonomia)',   blurb: 'Agentes autônomos, tool use, multi-agente e orquestração.' },
  { id: 'Produção',    track: 'ai', order: 4, color: 'var(--pillar-producao)',    blurb: 'DevOps de IA, observabilidade, segurança, custos e deploy.' },
];

export const trackOf = (technology: string, track?: TrackId): TrackId =>
  track ?? (technology === 'Engenharia de IA' ? 'ai' : 'stack');

export const pillarMeta = (p: Pillar): PillarMeta => PILLARS.find((x) => x.id === p)!;

/** Pilares de uma trilha, ordenados por `order`. Vazio se a trilha não usa pilares. */
export const pillarsForTrack = (track: TrackId): PillarMeta[] =>
  PILLARS.filter((p) => p.track === track).sort((a, b) => a.order - b.order);
