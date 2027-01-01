// main.js - fiação da interface do Quintal Sem Criadouro.
// Le o formulario, avalia pelas regras puras, renderiza sem innerHTML,
// salva só no aparelho e registra o service worker do PWA.

import { CAMPOS, EXEMPLO } from './lib/dados.js';
import { avaliar } from './lib/regras.js';
import { lerParametros } from './lib/validators.js';
import { apagarCaso, exportarCasos, importarCasos, lerCasos, salvarCaso } from './lib/store.js';
import { montarRelatorio } from './lib/relatorio.js';
import { atualizarSelo, pedirPersistencia, registrarSyncPeriodico } from './lib/pwa.js';
import { montarCarregando, montarErros, montarResultado, montarSalvos } from './ui.js';
import { montarExtra } from './extra-ui.js';

const doc = document;
const formulario = doc.querySelector('#formulario');
const resultadoEl = doc.querySelector('#resultado');
const salvosEl = doc.querySelector('#lista-salvos');
const avisoEl = doc.querySelector('#aviso');
let ultimaEntrada = null;
let ultimoResultado = null;

function avisar(texto) {
  if (avisoEl) avisoEl.textContent = texto;
}

function lerFormulario() {
  const entrada = {};
  for (const campo of CAMPOS) {
    const el = /** @type {any} */ (doc.querySelector(`#campo-${campo.id}`));
    if (!el) continue;
    if (campo.tipo === 'checkbox') entrada[campo.id] = el.checked;
    else if (campo.tipo === 'numero') entrada[campo.id] = el.value === '' ? '' : Number(el.value);
    else entrada[campo.id] = el.value;
  }
  return entrada;
}

function preencherFormulario(entrada) {
  for (const campo of CAMPOS) {
    const el = /** @type {any} */ (doc.querySelector(`#campo-${campo.id}`));
    if (!el) continue;
    if (campo.tipo === 'checkbox') el.checked = entrada[campo.id] === true;
    else el.value = entrada[campo.id] ?? '';
  }
}

function renderizarSalvos() {
  const casos = lerCasos(window.localStorage);
  salvosEl.replaceChildren(montarSalvos(doc, casos, {
    abrir(caso) {
      preencherFormulario(caso.entrada);
      mostrar(caso.entrada);
      doc.querySelector('#resultado').scrollIntoView({ behavior: 'smooth' });
    },
    apagar(caso) {
      apagarCaso(window.localStorage, caso.id);
      renderizarSalvos();
      avisar('Conferência apagada deste aparelho.');
    },
  }));
  atualizarSelo(navigator, casos.length);
}

function mostrar(entrada) {
  const hoje = new Date().toISOString().slice(0, 10);
  const resultado = avaliar(entrada, hoje);
  if (!resultado.ok) {
    resultadoEl.replaceChildren(montarErros(doc, resultado.erros));
    return resultado;
  }
  ultimaEntrada = entrada;
  ultimoResultado = resultado;
  resultadoEl.replaceChildren(montarResultado(doc, entrada, resultado, {
    salvar(ent, res) {
      const salvo = salvarCaso(window.localStorage, {
        id: `caso-${Date.now()}`,
        rotulo: res.rotulo,
        salvoEm: new Date().toLocaleDateString('pt-BR'),
        entrada: ent,
      });
      avisar(salvo.ok ? 'Conferência salva neste aparelho.' : salvo.erro);
      renderizarSalvos();
    },
    async copiar(ent, res) {
      const texto = montarRelatorio(ent, res);
      try {
        await navigator.clipboard.writeText(texto);
        avisar('Resumo copiado.');
      } catch {
        avisar('Não foi possível copiar automaticamente. Use Imprimir e guarde o PDF.');
      }
    },
    imprimir() { window.print(); },
  }));
  return resultado;
}

formulario?.addEventListener('submit', (evento) => {
  evento.preventDefault();
  mostrar(lerFormulario());
});

doc.querySelector('#botao-exemplo')?.addEventListener('click', () => {
  preencherFormulario(EXEMPLO);
  mostrar({ ...EXEMPLO });
});

doc.querySelector('#botao-exportar')?.addEventListener('click', () => {
  const casos = lerCasos(window.localStorage);
  const blob = new Blob([exportarCasos(casos)], { type: 'application/json' });
  const link = doc.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'quintal-sem-criadouro-salvos.json';
  link.click();
  URL.revokeObjectURL(link.href);
});

doc.querySelector('#arquivo-importar')?.addEventListener('change', async (evento) => {
  const arquivo = /** @type {any} */ (evento.target).files?.[0];
  if (!arquivo) return;
  salvosEl.setAttribute('aria-busy', 'true');
  salvosEl.replaceChildren(montarCarregando(doc, 'Importando as semanas salvas e conferindo o arquivo antes de guardar...'));
  try {
    const texto = await arquivo.text();
    const importado = importarCasos(texto);
    if (!importado.ok) {
      avisar(importado.erro);
      return;
    }
    for (const caso of importado.casos) salvarCaso(window.localStorage, caso);
    avisar(`${importado.casos.length} conferência(s) importada(s) para este aparelho.`);
  } catch {
    avisar('Não foi possível ler o arquivo escolhido. Confira se é o JSON exportado aqui e tente de novo.');
  } finally {
    salvosEl.removeAttribute('aria-busy');
    renderizarSalvos();
  }
});

const extraEl = doc.querySelector('#extra-conteúdo');
if (extraEl) montarExtra(doc, extraEl, { avisar });

renderizarSalvos();
if (lerParametros(window.location.search).exemplo) {
  preencherFormulario(EXEMPLO);
  mostrar({ ...EXEMPLO });
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(async (registro) => {
    await pedirPersistencia(navigator.storage);
    await registrarSyncPeriodico(registro, navigator.permissions);
  }).catch(() => {});
}
