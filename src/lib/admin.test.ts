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
