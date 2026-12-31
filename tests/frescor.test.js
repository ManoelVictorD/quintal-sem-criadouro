import { describe, expect, it } from 'vitest';
import { FRESCOR, REGRAS } from '../src/lib/dados.js';

describe('frescor das regras', () => {
  it('validade declarada ainda não venceu', () => {
    const hoje = new Date().toISOString().slice(0, 10);
    expect(hoje <= FRESCOR.validoAte,
      `regras vencidas em ${FRESCOR.validoAte}: reconferir fontes`).toBe(true);
    expect(FRESCOR.atualizadoEm).toBe('2026-12-31');
  });

  it('toda regra tem fonte nomeada e data não futura', () => {
    const hoje = new Date().toISOString().slice(0, 10);
    for (const [nome, regra] of Object.entries(REGRAS)) {
      expect(regra.fonte.length, nome).toBeGreaterThan(20);
      expect(regra.dataFonte <= hoje, nome).toBe(true);
    }
  });
});
