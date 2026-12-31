// fuzz.mjs - fuzzing das funcoes puras (baseline A46), seed fixo.
// Invariantes: entrada qualquer nunca lanca excecao; resultado ok
// sempre tem sinais, texto pronto e contadores somando; importacao
// malformada nunca quebra.

import { avaliar } from '../src/lib/regras.js';
import { CAMPOS, EXEMPLO, OPCOES } from '../src/lib/dados.js';
import { normalizarEntrada } from '../src/lib/validators.js';
import { importarCasos as importar } from '../src/lib/store.js';

let seed = 20261231;
function aleatorio() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
const escolher = (lista) => lista[Math.floor(aleatorio() * lista.length)];

const ITERACOES = 4000;
for (let i = 0; i < ITERACOES; i++) {
  const entrada = {};
  for (const campo of CAMPOS) {
    if (campo.tipo === 'select') entrada[campo.id] = escolher([...OPCOES[campo.id], '', 'x', null]);
    else if (campo.tipo === 'numero') entrada[campo.id] = escolher([0, 1, 7, 42, 999999, -1, 'lixo', null]);
    else if (campo.tipo === 'checkbox') entrada[campo.id] = escolher([true, false, 'sim', null]);
    else entrada[campo.id] = escolher(['texto', '', '<img onerror>', 'x'.repeat(200), null]);
  }
  const r = avaliar(entrada, '2026-12-31');
  if (r.ok) {
    if (!r.sinais.length) throw new Error('invariante: resultado sem sinais');
    if (r.graves + r.atencoes + r.impeditivos + r.cumpridos !== r.sinais.length) {
      throw new Error('invariante: contadores nao somam os sinais');
    }
    if (!r.textoPronto || r.textoPronto.length < 20) throw new Error('invariante: texto pronto ausente');
    for (const sinal of r.sinais) {
      if (!sinal.fonte || !sinal.dataFonte) throw new Error('invariante: sinal sem fonte ou data');
    }
  } else if (!r.erros?.length) {
    throw new Error('invariante: erro sem mensagem');
  }
  normalizarEntrada(entrada);
  importar(JSON.stringify({ app: 'quintal-sem-criadouro', casos: [{ entrada }, { entrada: EXEMPLO }] }));
  importar(escolher(['', 'lixo', '{}', '[]', null]));
}
console.log(`Fuzz OK: ${ITERACOES} iteracoes, invariantes mantidas.`);
