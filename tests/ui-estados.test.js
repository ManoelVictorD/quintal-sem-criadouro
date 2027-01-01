// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { montarCarregando, montarErros, montarResultado, montarSalvos } from '../src/ui.js';
import { montarRelatorio } from '../src/lib/relatorio.js';

describe('ui do resultado', () => {
  it('monta veredito, sinais com fonte, lista, texto e roteiro', () => {
    const resultado = avaliar(EXEMPLO, '2026-12-31');
    const callbacks = { salvar: vi.fn(), copiar: vi.fn(), imprimir: vi.fn() };
    const node = montarResultado(document, EXEMPLO, resultado, callbacks);
    expect(node.querySelector('.veredito-cartao')).toBeTruthy();
    expect(node.querySelector('.veredito-titulo').textContent).toBe(resultado.rotulo);
    expect(node.querySelectorAll('.sinal').length).toBe(resultado.sinais.length);
    expect(node.textContent).toContain('Texto pronto para usar');
    expect(node.textContent).toContain('Roteiro passo a passo');
    node.querySelector('.botao-primario').click();
    expect(callbacks.salvar).toHaveBeenCalled();
    const botoes = node.querySelectorAll('.acoes-resultado button');
    botoes[1].click();
    botoes[2].click();
    expect(callbacks.copiar).toHaveBeenCalled();
    expect(callbacks.imprimir).toHaveBeenCalled();
  });

  it('medidor de pontuação aparece quando ha pontuação', () => {
    const resultado = avaliar(EXEMPLO, '2026-12-31');
    resultado.pontuacao = 55;
    const node = montarResultado(document, EXEMPLO, resultado, {});
    expect(node.querySelector('.medidor')).toBeTruthy();
    expect(node.textContent).toContain('55 de 100');
  });

  it('dado hostil vira texto, nunca marcacao', () => {
    const resultado = avaliar(EXEMPLO, '2026-12-31');
    resultado.textoPronto = '<img src=x onerror=alert(1)>';
    const node = montarResultado(document, EXEMPLO, resultado, {});
    expect(node.querySelector('img')).toBeNull();
    expect(node.textContent).toContain('<img');
  });

  it('salvos vazio e com item, erros com alerta', () => {
    expect(montarSalvos(document, []).textContent).toContain('Nenhuma conferência salva');
    const callbacks = { abrir: vi.fn(), apagar: vi.fn() };
    const node = montarSalvos(document,
      [{ id: 'a', rotulo: 'Caso', salvoEm: '31/12/2026', entrada: EXEMPLO }], callbacks);
    expect(node.querySelector('.salvo')).toBeTruthy();
    node.querySelectorAll('button')[0].click();
    node.querySelectorAll('button')[1].click();
    expect(callbacks.abrir).toHaveBeenCalled();
    expect(callbacks.apagar).toHaveBeenCalled();
    const erros = montarErros(document, ['Falta responder X']);
    expect(erros.getAttribute('role')).toBe('alert');
    expect(erros.textContent).toContain('Falta responder X');
  });

  it('relatório em texto puro com fonte e validade', () => {
    const resultado = avaliar(EXEMPLO, '2026-12-31');
    const texto = montarRelatorio(EXEMPLO, resultado);
    expect(texto).toContain(resultado.rotulo);
    expect(texto).toContain('Regra por regra');
    expect(texto).toContain('31/03/2027');
    expect(montarRelatorio(EXEMPLO, null)).toBe('');
    expect(montarRelatorio(EXEMPLO, { ok: false })).toBe('');
  });

  it('estados carregando, vazio e erro com recuperação', () => {
    const carregando = montarCarregando(document);
    expect(carregando.getAttribute('role')).toBe('status');
    expect(carregando.getAttribute('aria-busy')).toBe('true');
    expect(carregando.querySelector('.carregando-esqueleto').getAttribute('aria-hidden')).toBe('true');
    expect(carregando.querySelectorAll('.carregando-barra').length).toBe(3);
    expect(carregando.textContent).toContain('Montando o mapa da semana');
    const vazio = montarSalvos(document, []);
    expect(vazio.textContent).toContain('Nenhuma conferência salva');
    expect(vazio.textContent).toContain('toque no exemplo');
    const erro = montarErros(document, ['Falta responder X']);
    expect(erro.getAttribute('role')).toBe('alert');
    expect(erro.querySelector('.erros-recuperacao').textContent).toContain('o placar e as semanas salvas continuam');
  });
});
