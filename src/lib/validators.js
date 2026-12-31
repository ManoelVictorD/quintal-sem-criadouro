// validators.js - saneamento de tudo que entra de fora (formulario,
// URL, arquivo importado, armazenamento local). Dado ruim vira erro
// legível, nunca excecao nem tela quebrada (baseline A9/A10).

import { validarEntrada } from './regras.js';
import { CAMPOS, OPCOES } from './dados.js';

export function textoSeguro(valor, max = 120) {
  if (typeof valor !== 'string') return '';
  return valor.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
}

export function normalizarEntrada(bruto) {
  if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) return null;
  const entrada = {};
  for (const campo of CAMPOS) {
    const valor = bruto[campo.id];
    if (campo.tipo === 'select') {
      entrada[campo.id] = OPCOES[campo.id].includes(valor) ? valor : '';
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      entrada[campo.id] = Number.isFinite(numero) && numero >= 0 ? numero : '';
    } else if (campo.tipo === 'checkbox') {
      entrada[campo.id] = valor === true;
    } else {
      entrada[campo.id] = textoSeguro(valor, 80);
    }
  }
  return validarEntrada(entrada).length === 0 ? entrada : null;
}

// Parametros de URL aceitos: SO exemplo=1 (demonstração determinística
// dos gates visuais). Nenhum parâmetro muda regra ou veredito.
export function lerParametros(busca) {
  const params = new URLSearchParams(typeof busca === 'string' ? busca : '');
  return { exemplo: params.get('exemplo') === '1' };
}
