// extra-ui.js - partida de inspeção jogavel (sem innerHTML).
import { el } from './ui.js';
import { FOCOS, jogar, novaPartida, placar } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;
  let partida = novaPartida();
  const titulo = el(doc, 'h3', 'subtitulo', 'Partida da semana: elimine os 8 focos escondidos');
  const instrucao = el(doc, 'p', null,
    'Toque em cada foco para resolver com a ação certa: eliminar, tampar, limpar ou avisar. Cada foco resolvido explica por que ele era risco. Placar completo vale 100 pontos.');
  const placarEl = el(doc, 'p', 'aviso');
  placarEl.setAttribute('role', 'status');
  const mensagem = el(doc, 'p', 'texto-pronto', 'A chuva passou ontem. Faca a volta de inspeção.');
  const grade = el(doc, 'div', 'jogo-grade');
  const botoes = new Map();
  const atualizar = () => {
    const p = placar(partida);
    placarEl.textContent = `Placar: ${p.resolvidos} de ${p.total} focos, ${p.pontos} pontos, nível ${p.nivel}.`;
  };
  for (const foco of FOCOS) {
    const botao = el(doc, 'button', 'foco', foco.nome);
    botao.type = 'button';
    botao.addEventListener('click', () => {
      const resultado = jogar(partida, foco.id);
      partida = resultado.partida;
      mensagem.textContent = resultado.completo
        ? `${resultado.mensagem} Quintal limpo: repita a volta real em 7 dias ou após o próximo temporal.`
        : resultado.mensagem;
      if (partida.eliminados.includes(foco.id)) botao.classList.add('foco-eliminado');
      atualizar();
    });
    botoes.set(foco.id, botao);
    grade.append(botao);
  }
  const reiniciar = el(doc, 'button', 'botao', 'Nova semana, nova partida');
  reiniciar.type = 'button';
  reiniciar.addEventListener('click', () => {
    partida = novaPartida();
    for (const botao of botoes.values()) botao.classList.remove('foco-eliminado');
    mensagem.textContent = 'Nova semana: a chuva encheu tudo de novo. Faca a volta.';
    atualizar();
  });
  atualizar();
  container.replaceChildren(titulo, instrucao, placarEl, grade, mensagem, reiniciar);
}
