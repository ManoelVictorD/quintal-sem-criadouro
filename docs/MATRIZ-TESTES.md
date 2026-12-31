# Matriz de testes: Quintal Sem Criadouro

| Camada | Evidencia neste repositorio |
|---|---|
| Unidade | `tests/regras.test.js`, `tests/extra.test.js`, `tests/store-validators.test.js` |
| Componente e UI | `tests/ui-estados.test.js` com jsdom, incluindo dado hostil |
| Estática e segurança | `tests/static.test.js`: CSP, innerHTML, residuo de modelo, travessao, canario, frescor |
| Frescor | `tests/frescor.test.js` e workflow diário `frescor-dados.yml` |
| Fuzz | `scripts/fuzz.mjs`, 4000 iteracoes com seed fixo e invariantes |
| Coverage | Vitest com threshold ratchet medido no nascimento |
| Mutacao | Stryker configurado no repositorio, gate no workflow de mutacao |
| Console | `scripts/console-check.mjs`, zero mensagens no fluxo principal |
| Acessibilidade | `scripts/axe-check.mjs`, zero critica ou seria em 3 viewports |
| Visual | `scripts/visual-regression.mjs`, baselines desktop, tablet e celular, zero overflow |
| Performance | `scripts/performance-budget.mjs`, orçamento medido e travado |
| Teclado | `scripts/teclado-check.mjs`, ordem natural, skip link e foco visível |
| Dependencias | npm audit, Dependabot, Trivy, Gitleaks, Semgrep, CodeQL, SBOM, Socket e Scorecard no CI |
| Dispositivo emulado | Viewports de desktop, tablet e celular nos gates; aparelho fisico não executado, nomeado aqui |
| Offline e PWA | Service worker do shell, manifesto e icones; instalação conferida no gate visual |
| Aceitacao | Exemplo determinístico com veredito esperado em teste e no console-check |
| Exploratorio | Sessao de conferência visual das capturas antes da publicação, registrada no log do lote |

Camadas sem superficie neste produto estatico local: firmware, HIL e banco de dados não se aplicam porque não ha hardware nem persistencia em servidor; a persistencia local e testada na camada de unidade e UI.
