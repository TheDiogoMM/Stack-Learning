import { describe, it, expect } from 'vitest';
import { PILLARS, pillarsForTrack } from './tracks';

describe('pillarsForTrack', () => {
  it('retorna apenas os pilares da trilha pedida, ordenados por order', () => {
    const ai = pillarsForTrack('ai');
    expect(ai.map((p) => p.id)).toEqual(['Fundamentos', 'Integração', 'Autonomia', 'Produção']);
  });

  it('retorna array vazio para uma trilha sem pilares registrados', () => {
    expect(pillarsForTrack('stack')).toEqual([]);
  });

  it('todo pilar em PILLARS tem o campo track preenchido', () => {
    expect(PILLARS.every((p) => typeof p.track === 'string' && p.track.length > 0)).toBe(true);
  });
});
