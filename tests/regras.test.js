import { describe, expect, it } from 'vitest';
import { avaliar, formatarData, validarEntrada } from '../src/lib/regras.js';
import { EXEMPLO, REGRAS } from '../src/lib/dados.js';

describe('regras do Quintal Sem Criadouro', () => {
  it('exemplo determinístico produz o veredito esperado', () => {
    const r = avaliar(EXEMPLO, '2026-12-31');
    expect(r.ok).toBe(true);
    expect(r.veredito).toBe('semana-critica');
    expect(r.sinais.length).toBeGreaterThan(2);
    expect(r.textoPronto.length).toBeGreaterThan(40);
    expect(r.listaConferencia.length).toBeGreaterThan(3);
    expect(r.roteiro.length).toBeGreaterThan(2);
    expect(r.alertas.length).toBeGreaterThan(0);
  });

  it('todo sinal carrega fonte nomeada e data valida', () => {
    const r = avaliar(EXEMPLO, '2026-12-31');
    for (const sinal of r.sinais) {
      expect(sinal.fonte.length).toBeGreaterThan(20);
      expect(sinal.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(REGRAS[sinal.regra]).toBeTruthy();
    }
  });

  it('contadores somam os sinais', () => {
    const r = avaliar(EXEMPLO, '2026-12-31');
    expect(r.graves + r.atencoes + r.impeditivos + r.cumpridos).toBe(r.sinais.length);
  });

  it('entrada vazia, nula e hostil viram erro legível, nunca excecao', () => {
    for (const entrada of [null, undefined, {}, [], 'x', 42,
      { ...EXEMPLO, campoInventado: '<script>alert(1)</script>' }]) {
      const r = avaliar(entrada, '2026-12-31');
      expect(typeof r.ok).toBe('boolean');
      if (!r.ok) expect(r.erros.length).toBeGreaterThan(0);
    }
  });

  it('valores extremos não quebram a avaliacao', () => {
    const extremo = { ...EXEMPLO };
    for (const chave of Object.keys(extremo)) {
      if (typeof extremo[chave] === 'number') extremo[chave] = 999999;
    }
    const r = avaliar(extremo, '2026-12-31');
    expect(r.ok).toBe(true);
    expect(r.rotulo.length).toBeGreaterThan(3);
  });

  it('validarEntrada aponta campo obrigatorio ausente', () => {
    expect(validarEntrada({}).length).toBeGreaterThan(0);
    expect(validarEntrada(EXEMPLO)).toEqual([]);
    expect(validarEntrada(null).length).toBe(1);
  });

  it('formatarData cobre ISO, lixo e nao-string', () => {
    expect(formatarData('2026-12-31')).toBe('31/12/2026');
    expect(formatarData('lixo')).toBe('lixo');
    expect(formatarData(null)).toBe('data não informada');
    expect(formatarData(42)).toBe('data não informada');
  });

  it('varredura de opcoes e extremos cobre os ramos das regras', async () => {
    const { CAMPOS, OPCOES } = await import('../src/lib/dados.js');
    for (const campo of CAMPOS) {
      if (campo.tipo === 'select') {
        for (const valor of OPCOES[campo.id]) {
          const r = avaliar({ ...EXEMPLO, [campo.id]: valor }, '2026-12-31');
          expect(r.ok).toBe(true);
        }
      } else if (campo.tipo === 'numero') {
        for (const valor of [0, 1, 3, 5, 8, 12, 30, 38, 40, 100, 100000]) {
          const r = avaliar({ ...EXEMPLO, [campo.id]: valor }, '2026-12-31');
          expect(r.ok).toBe(true);
        }
      } else if (campo.tipo === 'checkbox') {
        expect(avaliar({ ...EXEMPLO, [campo.id]: true }, '2026-12-31').ok).toBe(true);
        expect(avaliar({ ...EXEMPLO, [campo.id]: false }, '2026-12-31').ok).toBe(true);
      } else {
        expect(avaliar({ ...EXEMPLO, [campo.id]: '' }, '2026-12-31').ok).toBe(true);
        expect(avaliar({ ...EXEMPLO, [campo.id]: 'texto qualquer' }, '2026-12-31').ok).toBe(true);
      }
    }
  });

  it('mesmo caso, mesmo veredito (determinismo)', () => {
    const a = avaliar({
  "cenario": "quintal",
  "chuva": "forte",
  "calor": "quente",
  "focos": 6,
  "caixa": "abertos",
  "equipe": "familia"
}, '2026-12-31');
    const b = avaliar({
  "cenario": "quintal",
  "chuva": "forte",
  "calor": "quente",
  "focos": 6,
  "caixa": "abertos",
  "equipe": "familia"
}, '2027-01-15');
    expect(a.veredito).toBe(b.veredito);
    expect(a.rotulo).toBe(b.rotulo);
  });
});
