# Especialistas: Quintal Sem Criadouro

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **godotengine/godot (arsenal, Jogos)**
  - Decisão: Jogo com estado, rodada e placar de verdade, não página disfarçada; motor leve na web para custo zero.
  - Evidência: src/lib/extra.js com focos, clima e placar semanal; tests/extra.test.js.
- **dylantarre/animation-principles (A108, movimento)**
  - Decisão: Movimento com princípio nomeado antes da ferramenta: antecipação e respiro no feedback do foco eliminado.
  - Evidência: src/styles.css com transições curtas e prefers-reduced-motion respeitado.
- **microsoft/playwright (arsenal, Testes)**
  - Decisão: Tela do jogo conferida em navegador real nos 3 viewports.
  - Evidência: tests/visual/ com baselines desktop, tablet e mobile.
