# Especialistas: Quintal Sem Criadouro

Vereditos por disciplina conferidos em 31/12/2026 sobre a árvore
corrigida. Cada linha nomeia o que foi conferido neste produto e a
evidência; departamento sem superfície recebe o motivo nomeado, sem
veredito emprestado.

- ESP-01 produto e requisitos: PASSA, dor do criadouro invisível descrita em `docs/PRODUTO.md`, com os 6 campos da semana e os 8 focos da partida em `src/lib/dados.js` e `src/lib/extra.js`.
- ESP-02 arquitetura: PASSA, regra pura da semana separada da tela em `src/lib/regras.js`, partida isolada em `src/lib/extra.js` e persistência local em `src/lib/store.js`.
- ESP-03 ux e design system: PASSA, identidade de caderno de campo em `docs/DESIGN.md`, tokens em `src/styles.css` e estados carregando, vazio e erro com recuperação em `src/ui.js`.
- ESP-04 front-end: PASSA, DOM só com createElement e textContent em `src/ui.js` e `src/extra-ui.js`, CSP restritiva em `index.html` e console silencioso em `scripts/console-check.mjs`.
- ESP-05 back-end e API: N/A, sem servidor nem API própria: a superfície é PWA estática no aparelho, e o único contrato é o JSON das semanas exportado e importado validado em `src/lib/store.js`.
- ESP-06 dados e BI: PASSA, dicionário em `docs/DICIONARIO-DE-DADOS.md`, projeção e alerta com fonte e data em `src/lib/dados.js` e frescor até 31/03/2027.
- ESP-07 mobile e PWA: PASSA, manifesto em `public/manifest.webmanifest`, service worker só do shell em `public/sw.js` e partida jogável no celular com alvos de toque grandes.
- ESP-08 desktop: N/A, sem aplicativo desktop empacotado: o jogo roda no navegador de quem inspeciona, sem casca própria para endurecer.
- ESP-09 IoT e embarcados: N/A, sem firmware, sensor nem hardware próprio: chuva e calor são informados pela pessoa, nenhum aparelho é lido pelo produto.
- ESP-10 cloud, DevOps e SRE: PASSA, Pages e Actions com actions pinadas por SHA em `.github/workflows/`, SLO em `docs/SLO.md` e rollback em `docs/ROLLBACK.md`.
- ESP-11 segurança ofensiva: PASSA, entrada hostil virando texto em `tests/ui-estados.test.js`, fuzz em `scripts/fuzz.mjs` e matriz de ameaças em `THREAT-MODEL.md`.
- ESP-12 AppSec defensiva: PASSA, secret scan, SAST e auditoria de dependências nos workflows, lockfile versionado e canário de cópia plantado sem acesso.
- ESP-13 privacidade, LGPD e governança: PASSA, nenhum dado de saúde nem localização coletados, semanas só no aparelho conforme `PRIVACY.md` e sintoma mandando para atendimento em `src/lib/regras.js`.
- ESP-14 QA e testes: PASSA, matriz em `docs/MATRIZ-TESTES.md`, metamórfico, golden e combinatorial em `tests/antecipatorios.test.js` e cobertura com ratchet em `package.json`.
- ESP-15 performance: PASSA, orçamento executável em `scripts/performance-budget.mjs`, `lighthouserc.json` e altura reservada do carregando sem salto de layout.
- ESP-16 acessibilidade: PASSA, axe em `scripts/axe-check.mjs`, teclado em `scripts/teclado-check.mjs`, placar em role status, foco visível e cores forçadas no CSS.
- ESP-17 código limpo: PASSA, lint real e design-lint executados nesta passada, typecheck declarado e módulos abaixo do teto de linhas.
- ESP-18 documentação e DX: PASSA, README com uso local, produto, design, arquitetura, matriz e operação em `docs/`, com `llms.txt` na raiz.
- ESP-19 release e supply chain: PASSA, SBOM SPDX e atestação de proveniência em `.github/workflows/release.yml`, Dependabot com cooldown e verificação em `scripts/verificar-atestacao.sh`.
- ESP-20 observabilidade e incidente: PASSA, uptime agendado, console silencioso, `docs/INCIDENT-RESPONSE.md` e runbook próprio em `docs/RUNBOOK.md`, sem telemetria de quem joga.
- ESP-21 dados, ML e IA Aplicada: N/A, sem modelo treinado nem previsão própria: a projeção exibida é da fonte nomeada e o risco da semana é regra determinística testada.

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
