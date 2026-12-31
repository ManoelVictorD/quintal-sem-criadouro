// Especialistas ESP-01 a ESP-07 adaptados ao Quintal Sem Criadouro: selo,
// persistencia e sync periodico com detecção de suporte, camadas de
// cascata e documentos das disciplinas presentes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { atualizarSelo, estimativaDeUso, pedirPersistencia, registrarSyncPeriodico }
  from '../src/lib/pwa.js';

const ler = (p) => readFileSync(join(process.cwd(), p), 'utf8');

describe('ESP-07 selo de contagem', () => {
  it('sem suporte não quebra', async () => {
    expect(await atualizarSelo(null, 3)).toBe('sem-suporte');
    expect(await atualizarSelo({} , 3)).toBe('sem-suporte');
  });
  it('contagem real e zero limpa', async () => {
    const nav = { setAppBadge: vi.fn(async () => {}), clearAppBadge: vi.fn(async () => {}) };
    expect(await atualizarSelo(nav, 2)).toBe('selo');
    expect(await atualizarSelo(nav, 0)).toBe('limpo');
    expect(await atualizarSelo({ setAppBadge: vi.fn(async () => {}) }, 0)).toBe('limpo');
    expect(await atualizarSelo({ setAppBadge: vi.fn(async () => { throw new Error('x'); }) }, 1)).toBe('erro');
  });
});

describe('ESP-07 armazenamento persistente', () => {
  it('todos os ramos', async () => {
    expect(await pedirPersistencia(null)).toBe('sem-suporte');
    expect(await pedirPersistencia({})).toBe('sem-suporte');
    expect(await pedirPersistencia({ persisted: async () => true, persist: async () => false })).toBe('ja-persistente');
    expect(await pedirPersistencia({ persisted: async () => false, persist: async () => true })).toBe('concedida');
    expect(await pedirPersistencia({ persist: async () => false })).toBe('negada');
    expect(await pedirPersistencia({ persist: async () => { throw new Error('x'); } })).toBe('erro');
  });
  it('estimativa de uso', async () => {
    expect(await estimativaDeUso(null)).toBeNull();
    expect(await estimativaDeUso({})).toBeNull();
    expect(await estimativaDeUso({ estimate: async () => ({ usage: 10, quota: 100 }) })).toEqual({ uso: 10, cota: 100 });
    expect(await estimativaDeUso({ estimate: async () => ({}) })).toEqual({ uso: 0, cota: 0 });
    expect(await estimativaDeUso({ estimate: async () => { throw new Error('x'); } })).toBeNull();
  });
  it('sync periodico', async () => {
    expect(await registrarSyncPeriodico(null, null)).toBe('sem-suporte');
    expect(await registrarSyncPeriodico({} , null)).toBe('sem-suporte');
    const registro = { periodicSync: { register: vi.fn(async () => {}) } };
    expect(await registrarSyncPeriodico(registro, null)).toBe('registrado');
    expect(await registrarSyncPeriodico(registro,
      { query: async () => ({ state: 'denied' }) })).toBe('sem-permissao');
    expect(await registrarSyncPeriodico(registro,
      { query: async () => ({ state: 'granted' }) })).toBe('registrado');
    const falho = { periodicSync: { register: vi.fn(async () => { throw new Error('x'); }) } };
    expect(await registrarSyncPeriodico(falho, null)).toBe('erro');
  });
});

describe('camadas e documentos das disciplinas', () => {
  it('cascata declarada e utilidades em camada', () => {
    const css = ler('src/styles.css');
    expect(css).toContain('@layer tokens, base, componentes, utilidades;');
    expect(css).toContain('@layer componentes {');
    expect(ler('elevacao-a11y.css')).toContain('@layer utilidades');
    expect(css).toContain('@media (forced-colors: active)');
  });
  it('main liga pwa sem rede com dado do usuário', () => {
    const main = ler('src/main.js');
    expect(main).toContain('atualizarSelo');
    expect(main).toContain('pedirPersistencia');
    expect(main).toContain('registrarSyncPeriodico');
    expect(main).not.toMatch(/\bfetch\(|XMLHttpRequest/);
  });
  it('documentos das disciplinas existem e citam o produto', () => {
    for (const arquivo of ['docs/PRODUTO.md', 'docs/DESIGN.md', 'docs/MATRIZ-TESTES.md',
      'docs/ESPECIALISTAS.md', 'docs/MOBILE.md', 'docs/PERFORMANCE.md']) {
      expect(ler(arquivo), arquivo).toContain('Quintal Sem Criadouro');
    }
  });
});
