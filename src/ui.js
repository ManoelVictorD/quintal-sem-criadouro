// ui.js - construção do DOM do resultado e dos salvos.
// So createElement + textContent: nenhum innerHTML, nenhum dado do
// usuário vira marcação (baseline A9).

import { formatarData } from './lib/regras.js';
import { PRODUTO } from './lib/dados.js';

const ROTULO_NIVEL = {
  grave: 'Escale',
  impeditivo: 'Não cobre',
  atencao: 'Confira',
  ok: 'A seu favor',
};

export function el(doc, tag, classe, texto) {
  const node = doc.createElement(tag);
  if (classe) node.className = classe;
  if (texto != null) node.textContent = texto;
  return node;
}

export function montarResultado(doc, entrada, resultado, callbacks = {}) {
  const raiz = el(doc, 'div', 'resultado');
  const cartao = el(doc, 'article', `veredito-cartao veredito-${resultado.veredito}`);
  cartao.append(el(doc, 'p', 'veredito-selo', `${PRODUTO.nome} · resultado da conferência`));
  cartao.append(el(doc, 'h3', 'veredito-titulo', resultado.rotulo));
  if (resultado.pontuacao != null) {
    const medidor = el(doc, 'div', 'medidor');
    medidor.setAttribute('role', 'img');
    medidor.setAttribute('aria-label', `Pontuação do caso: ${resultado.pontuacao} de 100`);
    const barra = el(doc, 'span', 'medidor-barra');
    barra.style.width = `${Math.max(2, Math.min(100, resultado.pontuacao))}%`;
    medidor.append(barra);
    cartao.append(medidor);
    cartao.append(el(doc, 'p', 'medidor-rotulo', `Pontuação do caso: ${resultado.pontuacao} de 100`));
  }
  const contadores = el(doc, 'p', 'contadores',
    `${resultado.graves} ponto(s) grave(s), ${resultado.atencoes} para conferir, ${resultado.cumpridos} a seu favor.`);
  cartao.append(contadores);
  raiz.append(cartao);

  const lista = el(doc, 'ul', 'sinais');
  for (const s of resultado.sinais) {
    const item = el(doc, 'li', `sinal sinal-${s.nivel}`);
    item.append(el(doc, 'p', 'sinal-nivel', ROTULO_NIVEL[s.nivel]));
    item.append(el(doc, 'h4', 'sinal-titulo', s.titulo));
    item.append(el(doc, 'p', 'sinal-detalhe', s.detalhe));
    item.append(el(doc, 'p', 'sinal-fonte', `${s.fonte} · conferido em ${formatarData(s.dataFonte)}`));
    lista.append(item);
  }
  raiz.append(lista);

  const conferencia = el(doc, 'section', 'bloco');
  conferencia.append(el(doc, 'h3', 'subtitulo', 'Lista de conferência'));
  const ul = el(doc, 'ul', 'lista-conferencia');
  for (const item of resultado.listaConferencia) ul.append(el(doc, 'li', null, item));
  conferencia.append(ul);
  raiz.append(conferencia);

  const textoBloco = el(doc, 'section', 'bloco');
  textoBloco.append(el(doc, 'h3', 'subtitulo', 'Texto pronto para usar'));
  textoBloco.append(el(doc, 'p', 'texto-pronto', resultado.textoPronto));
  raiz.append(textoBloco);

  const roteiro = el(doc, 'section', 'bloco');
  roteiro.append(el(doc, 'h3', 'subtitulo', 'Roteiro passo a passo'));
  const ol = el(doc, 'ol', 'roteiro');
  for (const passo of resultado.roteiro) ol.append(el(doc, 'li', null, passo));
  roteiro.append(ol);
  raiz.append(roteiro);

  const alertas = el(doc, 'section', 'bloco alertas');
  alertas.append(el(doc, 'h3', 'subtitulo', 'Alertas honestos'));
  const ula = el(doc, 'ul', null);
  for (const a of resultado.alertas) ula.append(el(doc, 'li', null, a));
  alertas.append(ula);
  raiz.append(alertas);

  const acoes = el(doc, 'div', 'acoes-resultado');
  const salvar = el(doc, 'button', 'botao botao-primario', 'Salvar esta conferência');
  salvar.type = 'button';
  salvar.addEventListener('click', () => callbacks.salvar?.(entrada, resultado));
  const copiar = el(doc, 'button', 'botao', 'Copiar resumo');
  copiar.type = 'button';
  copiar.addEventListener('click', () => callbacks.copiar?.(entrada, resultado));
  const imprimir = el(doc, 'button', 'botao', 'Imprimir');
  imprimir.type = 'button';
  imprimir.addEventListener('click', () => callbacks.imprimir?.());
  acoes.append(salvar, copiar, imprimir);
  raiz.append(acoes);
  return raiz;
}

export function montarSalvos(doc, casos, callbacks = {}) {
  const raiz = el(doc, 'div', 'salvos');
  if (!casos.length) {
    raiz.append(el(doc, 'p', 'vazio',
      'Nenhuma conferência salva ainda. Preencha o formulario ou toque no exemplo, confira o resultado e salve aqui para comparar depois. Tudo fica só neste aparelho.'));
    return raiz;
  }
  const lista = el(doc, 'ul', 'lista-salvos');
  for (const caso of casos) {
    const item = el(doc, 'li', 'salvo');
    item.append(el(doc, 'p', 'salvo-rotulo', caso.rotulo));
    item.append(el(doc, 'p', 'salvo-data', caso.salvoEm ? `Salvo em ${caso.salvoEm}` : 'Salvo neste aparelho'));
    const abrir = el(doc, 'button', 'botao', 'Abrir');
    abrir.type = 'button';
    abrir.addEventListener('click', () => callbacks.abrir?.(caso));
    const apagar = el(doc, 'button', 'botao botao-perigo', 'Apagar');
    apagar.type = 'button';
    apagar.addEventListener('click', () => callbacks.apagar?.(caso));
    item.append(abrir, apagar);
    lista.append(item);
  }
  raiz.append(lista);
  return raiz;
}

export function montarCarregando(doc, mensagem = 'Montando o mapa da semana: chuva, calor e focos...') {
  const caixa = el(doc, 'div', 'carregando');
  caixa.setAttribute('role', 'status');
  caixa.setAttribute('aria-busy', 'true');
  caixa.setAttribute('aria-label', mensagem);
  const esqueleto = el(doc, 'div', 'carregando-esqueleto');
  esqueleto.setAttribute('aria-hidden', 'true');
  esqueleto.append(
    el(doc, 'span', 'carregando-barra carregando-barra-larga'),
    el(doc, 'span', 'carregando-barra'),
    el(doc, 'span', 'carregando-barra carregando-barra-curta'),
  );
  caixa.append(esqueleto, el(doc, 'p', 'carregando-texto', mensagem));
  return caixa;
}

export function montarErros(doc, erros) {
  const caixa = el(doc, 'div', 'erros');
  caixa.setAttribute('role', 'alert');
  caixa.append(el(doc, 'p', 'erros-titulo', 'Falta responder para o resultado sair certo:'));
  const lista = el(doc, 'ul', null);
  for (const erro of erros) lista.append(el(doc, 'li', null, erro));
  caixa.append(lista);
  caixa.append(el(doc, 'p', 'erros-recuperacao',
    'Complete os campos apontados acima e toque em Ver o resultado de novo. A partida, o placar e as semanas salvas continuam exatamente como estavam.'));
  return caixa;
}
