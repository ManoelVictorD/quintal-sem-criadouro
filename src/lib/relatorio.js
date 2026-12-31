// relatório.js - resumo em texto puro da conferência, para copiar,
// imprimir ou guardar. Texto puro cola em qualquer lugar sem carregar
// formatação nem script.

import { CAMPOS, FRESCOR, ROTULOS_OPCAO } from './dados.js';
import { formatarData } from './regras.js';

const NIVEL = { grave: 'ESCALE', impeditivo: 'NAO COBRE', atencao: 'CONFERIR', ok: 'A SEU FAVOR' };

export function montarRelatorio(entrada, resultado) {
  if (!resultado?.ok) return '';
  const linhas = [
    'QUINTAL SEM CRIADOURO - resumo da conferência',
    `Veredito: ${resultado.rotulo}`,
  ];
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    const rotulo = campo.tipo === 'select'
      ? (ROTULOS_OPCAO[campo.id][valor] ?? valor)
      : String(valor ?? '');
    linhas.push(`${campo.rotulo} ${rotulo}`);
  }
  linhas.push('', 'Regra por regra:');
  for (const s of resultado.sinais) {
    linhas.push(`- [${NIVEL[s.nivel]}] ${s.titulo}: ${s.detalhe} [${s.fonte}; conferido em ${formatarData(s.dataFonte)}]`);
  }
  linhas.push('', 'Lista de conferência:');
  for (const item of resultado.listaConferencia) linhas.push(`- ${item}`);
  linhas.push('', 'Texto pronto:', resultado.textoPronto);
  linhas.push('', 'Roteiro:');
  resultado.roteiro.forEach((passo, i) => linhas.push(`${i + 1}. ${passo}`));
  linhas.push('', 'Alertas:', ...resultado.alertas.map((a) => `- ${a}`));
  linhas.push('', `Ferramenta educativa, sem vínculo com órgão público ou empresa citada. Regras conferidas em ${formatarData(FRESCOR.atualizadoEm)}, válidas até ${formatarData(FRESCOR.validoAte)}.`);
  return linhas.join('\n');
}
