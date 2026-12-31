// regras.js - regras de negócio puras do Quintal Sem Criadouro.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  let risco = 0;
  const chuvaPeso = { sem: 0, fraca: 12, forte: 26, temporal: 34 }[entrada.chuva];
  const calorPeso = { ameno: 4, quente: 16, extremo: 24 }[entrada.calor];
  risco += chuvaPeso + calorPeso + Math.min(30, Number(entrada.focos) * 5);
  if (entrada.caixa === 'abertos') risco += 18;
  if (entrada.caixa === 'nao-sei') risco += 10;
  if (entrada.chuva !== 'sem') sinais.push(sinal('atencao', 'Chuva enche o que estava seco', 'Pratinho, calha, pneu e tampa viram criadouro depois da chuva. A inspeção que vale é a do dia seguinte ao temporal, não a da véspera.', 'alerta'));
  if (entrada.calor !== 'ameno') sinais.push(sinal('atencao', 'Calor acelera o ciclo', 'Em tempo quente o ciclo de ovo a mosquito adulto pode fechar em cerca de uma semana. Inspeção semanal é o intervalo que quebra o ciclo antes da picada.', 'ciclo'));
  if (Number(entrada.focos) > 0) sinais.push(sinal('grave', `${entrada.focos} foco(s) já vistos`, 'Foco visto e não eliminado hoje vira mosquito na semana que vem. Eliminar, tampar ou limpar na hora, e fotografar o antes e depois para o placar.', 'ciclo'));
  else sinais.push(sinal('ok', 'Nenhum foco visto ainda', 'Quintal sem foco visível é bom começo, mas calha, caixa e ralo escondem água. O jogo treina o olho para o foco que não aparece na primeira volta.', 'alerta'));
  if (entrada.caixa === 'abertos') sinais.push(sinal('grave', 'Reservatório aberto é fábrica', 'Caixa de água aberta produz mosquito em escala e por meses. Tampar, vedar e telar extravasor é a jogada de maior valor da semana.', 'ciclo'));
  sinais.push(sinal('atencao', 'Temporada projetada pede rotina', 'A projeção nacional é de cerca de 866 mil casos prováveis na temporada, sem contar o El Niño forte. Rotina semanal em casa é o que separa o bairro do pico de abril.', 'projecao'));
  const veredito = risco >= 70 ? 'semana-critica' : risco >= 40 ? 'semana-de-atencao' : 'semana-controlada';
  const rotulo = veredito === 'semana-critica' ? 'SEMANA CRÍTICA: INSPECIONE HOJE' : veredito === 'semana-de-atencao' ? 'SEMANA DE ATENÇÃO' : 'SEMANA CONTROLADA';
  return finalizar(veredito, rotulo, sinais, {
    pontuacao: Math.min(100, risco),
    listaConferencia: ['Pratinhos de planta eliminados ou com areia', 'Calhas limpas e sem água empoçada', 'Caixa de água tampada, vedada e com tela no extravasor', 'Garrafas, pneus e baldes virados ou guardados', 'Ralos e bandejas de ar-condicionado conferidos', 'Foto do antes e depois de cada foco eliminado'],
    textoPronto: `Inspeção da semana concluída: ${entrada.focos} foco(s) com água parada encontrado(s) e eliminado(s). Chuva e calor da semana pedem nova volta em 7 dias. Quem topa repetir comigo e bater o placar?`,
    roteiro: ['Jogue a partida de inspeção abaixo e elimine os focos escondidos no cenário.', 'Faça a volta real no cenário escolhido com a lista de conferência na mão.', 'Fotografe cada foco eliminado e salve a semana aqui.', 'Repita em 7 dias, ou no dia seguinte a qualquer temporal.'],
    alertas: ['Jogo educativo de prevenção. Febre, dor atrás dos olhos ou manchas na pele pedem atendimento de saúde, não placar.', 'Projeção não é certeza: é o tamanho do risco que a rotina semanal ajuda a evitar.'],
  });

}
