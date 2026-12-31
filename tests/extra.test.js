import { describe, expect, it } from 'vitest';
import { FOCOS, jogar, novaPartida, placar } from '../src/lib/extra.js';

describe('jogo de inspeção', () => {
  it('partida completa vale 100 pontos e nível quintal limpo', () => {
    let partida = novaPartida();
    for (const foco of FOCOS) partida = jogar(partida, foco.id).partida;
    expect(placar(partida)).toEqual({ resolvidos: 8, total: 8, pontos: 100, nivel: 'quintal limpo' });
  });
  it('repetir foco e foco desconhecido não pontuam', () => {
    const primeira = jogar(novaPartida(), FOCOS[0].id);
    const repetida = jogar(primeira.partida, FOCOS[0].id);
    expect(repetida.partida.pontos).toBe(10);
    expect(jogar(novaPartida(), 'inexistente').mensagem).toContain('desconhecido');
    expect(placar(novaPartida()).nivel).toBe('primeira volta');
  });
});
