import { describe, expect, it } from 'vitest';
import { apagarCaso, exportarCasos, importarCasos, lerCasos, salvarCaso } from '../src/lib/store.js';
import { lerParametros, normalizarEntrada, textoSeguro } from '../src/lib/validators.js';
import { EXEMPLO } from '../src/lib/dados.js';

function memoria() {
  const mapa = new Map();
  return {
    getItem: (k) => mapa.get(k) ?? null,
    setItem: (k, v) => mapa.set(k, v),
  };
}

describe('store local', () => {
  it('salva, le, apaga e limita', () => {
    const storage = memoria();
    expect(lerCasos(storage)).toEqual([]);
    const salvo = salvarCaso(storage, { id: 'a', rotulo: 'Caso A', salvoEm: '31/12/2026', entrada: EXEMPLO });
    expect(salvo.ok).toBe(true);
    expect(lerCasos(storage)).toHaveLength(1);
    salvarCaso(storage, { entrada: EXEMPLO });
    expect(lerCasos(storage)).toHaveLength(2);
    const depois = apagarCaso(storage, 'a');
    expect(depois.casos).toHaveLength(1);
  });

  it('entrada invalida não salva e storage quebrado não lanca', () => {
    expect(salvarCaso(memoria(), { entrada: {} }).ok).toBe(false);
    expect(salvarCaso(memoria(), null).ok).toBe(false);
    const quebrado = { getItem: () => '{{lixo', setItem: () => { throw new Error('cheio'); } };
    expect(lerCasos(quebrado)).toEqual([]);
    expect(salvarCaso(quebrado, { entrada: EXEMPLO }).ok).toBe(false);
    expect(apagarCaso(quebrado, 'x').ok).toBe(false);
  });

  it('exporta e importa com trava de app e tamanho', () => {
    const casos = [{ id: 'a', rotulo: 'A', salvoEm: '', entrada: EXEMPLO }];
    const texto = exportarCasos(casos);
    expect(texto).toContain('quintal-sem-criadouro');
    const importado = importarCasos(texto);
    expect(importado.ok).toBe(true);
    expect(importado.casos).toHaveLength(1);
    expect(importarCasos('lixo').ok).toBe(false);
    expect(importarCasos('{"app":"outro","casos":[]}').ok).toBe(false);
    expect(importarCasos('x'.repeat(200001)).ok).toBe(false);
    expect(importarCasos(null).ok).toBe(false);
  });
});

describe('validators', () => {
  it('textoSeguro remove controle e limita', () => {
    expect(textoSeguro('  a\u0000b  ')).toBe('ab');
    expect(textoSeguro(42)).toBe('');
    expect(textoSeguro('x'.repeat(200))).toHaveLength(120);
  });

  it('normalizarEntrada descarta chave extra e tipo errado', () => {
    const normalizada = normalizarEntrada({ ...EXEMPLO, extra: 'x' });
    expect(normalizada).toBeTruthy();
    expect(normalizada.extra).toBeUndefined();
    expect(normalizarEntrada(null)).toBeNull();
    expect(normalizarEntrada([])).toBeNull();
    expect(normalizarEntrada({})).toBeNull();
  });

  it('só exemplo=1 e aceito na URL', () => {
    expect(lerParametros('?exemplo=1')).toEqual({ exemplo: true });
    expect(lerParametros('?exemplo=0&veredito=x')).toEqual({ exemplo: false });
    expect(lerParametros(null)).toEqual({ exemplo: false });
  });
});
