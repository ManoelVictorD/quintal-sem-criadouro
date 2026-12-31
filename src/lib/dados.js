// dados.js - fatos, fontes, campos e validade do Quintal Sem Criadouro.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'quintal-sem-criadouro',
  nome: "Quintal Sem Criadouro",
  tipo: "Jogos",
};

export const REGRAS = {
  "alerta": {
    "fonte": "Ministério da Saúde, Nota Informativa nº 15/2026, publicada em 17/12/2026: intensificar prevenção e revisar planos de contingência diante do risco de aumento de dengue e chikungunya com o El Niño",
    "dataFonte": "2026-12-17"
  },
  "projecao": {
    "fonte": "Fiocruz/InfoDengue-Mosqlimate, apresentado em 06/11/2026: cerca de 866 mil casos prováveis de dengue na temporada 2026/2027, intervalo de 569 mil a 1,6 milhão, pico em abril/2027, sem o efeito do El Niño muito forte",
    "dataFonte": "2026-11-06"
  },
  "ciclo": {
    "fonte": "Ministério da Saúde, orientação de prevenção da dengue: o Aedes aegypti se reproduz em água parada limpa ou pouco suja é o ciclo de ovo a mosquito adulto pode fechar em cerca de uma semana em tempo quente, por isso a inspeção semanal quebra o ciclo",
    "dataFonte": "2026-12-17"
  }
};

export const CAMPOS = [
  {
    "id": "cenario",
    "rotulo": "Cenário da semana",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "chuva",
    "rotulo": "Chuva prevista na semana",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "calor",
    "rotulo": "Calor da semana",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "focos",
    "rotulo": "Focos com água parada que você já viu",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "caixa",
    "rotulo": "Caixa de água e reservatórios",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "equipe",
    "rotulo": "Quem inspeciona com você?",
    "tipo": "select",
    "obrigatorio": true
  }
];

export const OPCOES = {
  "cenario": [
    "quintal",
    "escola",
    "condominio",
    "obra"
  ],
  "chuva": [
    "sem",
    "fraca",
    "forte",
    "temporal"
  ],
  "calor": [
    "ameno",
    "quente",
    "extremo"
  ],
  "caixa": [
    "tampados",
    "abertos",
    "nao-sei"
  ],
  "equipe": [
    "sozinho",
    "familia",
    "turma",
    "agente"
  ]
};

export const ROTULOS_OPCAO = {
  "cenario": {
    "quintal": "Quintal de casa",
    "escola": "Pátio da escola",
    "condominio": "Área comum do condomínio",
    "obra": "Terreno e obra ao lado"
  },
  "chuva": {
    "sem": "Sem chuva",
    "fraca": "Chuva fraca em 2 dias",
    "forte": "Chuva forte em 4 dias",
    "temporal": "Temporal com acúmulo"
  },
  "calor": {
    "ameno": "Ameno, até 26 °C",
    "quente": "Quente, 27 °C a 32 °C",
    "extremo": "Extremo, acima de 32 °C"
  },
  "caixa": {
    "tampados": "Tampados e vedados",
    "abertos": "Algum aberto ou sem tela",
    "nao-sei": "Não conferi"
  },
  "equipe": {
    "sozinho": "Só eu",
    "familia": "Família junto",
    "turma": "Turma ou equipe",
    "agente": "Agente comunitário"
  }
};

export const EXEMPLO = {
  "cenario": "quintal",
  "chuva": "forte",
  "calor": "quente",
  "focos": 6,
  "caixa": "abertos",
  "equipe": "familia"
};
