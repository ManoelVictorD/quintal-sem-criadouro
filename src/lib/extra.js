// extra.js - lógica pura do jogo de inspeção de criadouros.
export const FOCOS = [
  { id: 'pratinho', nome: 'Pratinho de planta com água', acao: 'eliminar', explicacao: 'Pratinho cheio é o criadouro mais comum da casa. Eliminar a água ou encher de areia quebra o ciclo.' },
  { id: 'calha', nome: 'Calha entupida com água empoçada', acao: 'limpar', explicacao: 'Calha suja guarda água por semanas sem ninguém ver. Limpar e conferir o escoamento.' },
  { id: 'caixa', nome: 'Caixa de água destampada', acao: 'tampar', explicacao: 'Reservatório aberto produz mosquito em escala. Tampar, vedar e telar o extravasor.' },
  { id: 'pneu', nome: 'Pneu velho no canto do quintal', acao: 'eliminar', explicacao: 'Pneu guarda água da chuva por meses. Guardar sob cobertura ou descartar.' },
  { id: 'garrafa', nome: 'Garrafas viradas para cima', acao: 'eliminar', explicacao: 'Garrafa aberta junta água limpa, a preferida do Aedes. Virar ou guardar.' },
  { id: 'ralo', nome: 'Ralo externo com água parada', acao: 'limpar', explicacao: 'Ralo sem tela e sem uso diário vira criadouro escondido. Telar e jogar água sanitária conforme orientacao local.' },
  { id: 'bandeja', nome: 'Bandeja do ar-condicionado pingando', acao: 'limpar', explicacao: 'Bandeja com água constante alimenta o ciclo o ano inteiro. Drenar e limpar.' },
  { id: 'terreno', nome: 'Terreno vizinho com entulho e água', acao: 'avisar', explicacao: 'Foco fora do seu quintal se resolve avisando o dono é a prefeitura ou o agente de endemias.' },
];

export function novaPartida() {
  return { eliminados: [], pontos: 0, semana: 1 };
}

export function jogar(partida, focoId) {
  const foco = FOCOS.find((f) => f.id === focoId);
  if (!foco) return { partida, mensagem: 'Foco desconhecido.' };
  if (partida.eliminados.includes(focoId)) {
    return { partida, mensagem: 'Esse foco já foi resolvido nesta semana.' };
  }
  const eliminados = [...partida.eliminados, focoId];
  const pontos = eliminados.length * 10 + (eliminados.length === FOCOS.length ? 20 : 0);
  return {
    partida: { ...partida, eliminados, pontos },
    mensagem: foco.explicacao,
    completo: eliminados.length === FOCOS.length,
  };
}

export function placar(partida) {
  return {
    resolvidos: partida.eliminados.length,
    total: FOCOS.length,
    pontos: partida.pontos,
    nivel: partida.eliminados.length === FOCOS.length ? 'quintal limpo'
      : partida.eliminados.length >= 5 ? 'olho treinado'
        : partida.eliminados.length >= 1 ? 'comecando a enxergar' : 'primeira volta',
  };
}
