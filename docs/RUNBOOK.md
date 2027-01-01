# Temporada sem criadouro: operação do jogo

Quem cuida deste jogo pensa em semana, não em servidor. O risco
muda quando chove e quando esquenta, a partida treina o olho para
oito focos escondidos e o placar só vale se a volta real no quintal
acontecer. A operação abaixo segue esse ritmo.

## Antes de a temporada apertar

A projeção da temporada e o alerta do Ministério da Saúde moram em
`src/lib/dados.js`, cada fato com fonte e data. Antes do pico,
reconferir os dois na publicação oficial: número novo entra com data
nova, validade nova e teste de frescor verde. Projeção trocada sem
fonte é o defeito mais grave que este jogo pode publicar, porque a
família decide a rotina da semana em cima dela.

## Publicar uma mudança

```bash
npm ci --ignore-scripts
npm test
npm run build
```

Suíte verde, push na branch principal e o workflow de Pages coloca
a versão nova no ar. A conferência final é jogar: abrir a página no
celular, tocar no exemplo da semana de chuva forte, ver o veredito
crítico e resolver os oito focos até o placar fechar em 100. Se a
partida travar em algum foco, a versão não está publicada de
verdade, mesmo com a página respondendo.

## Sinais que pedem ação

- Temporal na previsão da região: nada muda no código, mas é a hora
  de conferir se a página está no ar e rápida, porque é no dia
  seguinte à chuva que a inspeção rende.
- Uptime reprovando: página fora do ar em semana crítica é perda
  direta de prevenção; tratar como prioridade do dia.
- Frescor reprovando: a validade das fontes passou de 31/03/2027 e
  o jogo está ensinando com dado velho; reconferir antes de
  qualquer outra mudança.
- Placar que não fecha: defeito na lógica de `src/lib/extra.js` ou
  na grade de `src/extra-ui.js`; reproduzir foco a foco e cobrir
  com teste antes de corrigir.

## Quando algo quebra na mão de quem joga

Semana salva que não importa quase sempre é arquivo de outro lugar:
pedir a exportação feita pelo próprio jogo e testar a importação
com ela. Erro de formulário mostra o que falta responder e preserva
partida e placar, então a orientação é completar os campos, nunca
começar do zero. Sintoma de dengue relatado em qualquer canal não
recebe orientação de jogo: a resposta é procurar atendimento de
saúde, como o próprio alerta do produto já diz.

## Voltar atrás

Se a versão nova piorar a partida ou trocar um número da temporada,
republicar o commit anterior conhecido bom pela API, sem reescrever
histórico, e jogar a partida completa na página restaurada para
provar. O motivo da volta entra no CHANGELOG no mesmo dia, com o
commit restaurado nomeado, para a próxima tentativa não repetir o
tropeço.

## Quem chamar

- Mantenedor: publicação, volta atrás e correção de número ou regra.
- Agente comunitário de endemias do bairro: foco fora do quintal,
  terreno vizinho e orientação local de eliminação.
- Prefeitura: entulho e água parada em área pública ou imóvel
  abandonado, pelo canal oficial do município.
- Serviço de saúde: febre, dor atrás dos olhos ou manchas na pele
  pedem atendimento, nunca placar.

A escalação segue a gravidade do mundo real, não a do código: saúde
primeiro, foco no bairro depois, defeito do jogo por último, salvo
página fora do ar em semana de temporal, que sobe na fila porque
fecha a janela da inspeção.
