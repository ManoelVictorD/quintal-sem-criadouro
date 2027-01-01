// Testes antecipatórios do jogo de inspeção: metamórfico, golden e
// combinatorial (pairwise sobre chuva, calor e reservatório).
import { describe, expect, it } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { FOCOS, jogar, novaPartida, placar } from '../src/lib/extra.js';

const HOJE = '2026-12-31';
const CALMO = {
  cenario: 'quintal', chuva: 'sem', calor: 'ameno', focos: 0,
  caixa: 'tampados', equipe: 'familia',
};

describe('antecipatórios: quintal sem criadouro', () => {
  it('metamórfico: mais focos, chuva ou calor nunca reduzem o risco da semana', () => {
    const porFocos = [0, 1, 3, 6, 20]
      .map((focos) => avaliar({ ...CALMO, focos }, HOJE).pontuacao);
    for (let i = 1; i < porFocos.length; i += 1) {
      expect(porFocos[i]).toBeGreaterThanOrEqual(porFocos[i - 1]);
    }
    const porChuva = ['sem', 'fraca', 'forte', 'temporal']
      .map((chuva) => avaliar({ ...CALMO, chuva }, HOJE).pontuacao);
    for (let i = 1; i < porChuva.length; i += 1) {
      expect(porChuva[i]).toBeGreaterThanOrEqual(porChuva[i - 1]);
    }
    const porCalor = ['ameno', 'quente', 'extremo']
      .map((calor) => avaliar({ ...CALMO, calor }, HOJE).pontuacao);
    for (let i = 1; i < porCalor.length; i += 1) {
      expect(porCalor[i]).toBeGreaterThanOrEqual(porCalor[i - 1]);
    }
    // Resolver foco a mais na partida nunca derruba o placar.
    let partida = novaPartida();
    let pontosAntes = placar(partida).pontos;
    for (const foco of FOCOS) {
      partida = jogar(partida, foco.id).partida;
      expect(placar(partida).pontos).toBeGreaterThanOrEqual(pontosAntes);
      pontosAntes = placar(partida).pontos;
    }
    expect(placar(partida).pontos).toBe(100);
  });

  it('golden: exemplo da semana de chuva forte fecha no resultado versionado', () => {
    const resultado = avaliar(EXEMPLO, HOJE);
    expect(resultado.rotulo).toBe('SEMANA CRÍTICA: INSPECIONE HOJE');
    expect(resultado.veredito).toBe('semana-critica');
    expect(resultado.pontuacao).toBe(90);
    expect(resultado.graves).toBe(2);
    expect(resultado.atencoes).toBe(3);
    expect(resultado.cumpridos).toBe(0);
    expect(resultado.sinais.map((s) => s.titulo)).toEqual([
      'Chuva enche o que estava seco',
      'Calor acelera o ciclo',
      '6 foco(s) já vistos',
      'Reservatório aberto é fábrica',
      'Temporada projetada pede rotina',
    ]);
  });

  it('combinatorial pairwise: chuva, calor e caixa sempre coerentes', () => {
    let combinacoes = 0;
    for (const chuva of ['sem', 'fraca', 'forte', 'temporal']) {
      for (const calor of ['ameno', 'quente', 'extremo']) {
        for (const caixa of ['tampados', 'abertos', 'nao-sei']) {
          const resultado = avaliar({ ...CALMO, chuva, calor, caixa, focos: 2 }, HOJE);
          combinacoes += 1;
          expect(resultado.ok).toBe(true);
          expect(resultado.pontuacao).toBeGreaterThanOrEqual(0);
          expect(resultado.pontuacao).toBeLessThanOrEqual(100);
          const esperado = resultado.pontuacao >= 70 ? 'semana-critica'
            : resultado.pontuacao >= 40 ? 'semana-de-atencao' : 'semana-controlada';
          expect(resultado.veredito).toBe(esperado);
          for (const sinal of resultado.sinais) {
            expect(sinal.fonte.length).toBeGreaterThan(10);
            expect(sinal.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
          }
          expect(resultado.graves + resultado.atencoes + resultado.cumpridos
            + resultado.impeditivos).toBe(resultado.sinais.length);
        }
      }
    }
    expect(combinacoes).toBe(36);
  });
});
