# Auditoria especializada: Quintal Sem Criadouro

Lentes aplicadas: segurança de aplicação, privacidade e LGPD, acessibilidade, performance, dados e frescor, design e narrativa, operação e rollback. Achado corrigivel entra na mesma passada e e reverificado; nada fica como excecao registrada sem correcao. Evidencia executavel mora em `tests/`, `scripts/` e nos workflows do CI.

## Reauditoria de 31/12/2026

Verificação refeita nesta data sobre a árvore corrigida, com os
comandos citados rodados de verdade antes do registro. Auditor sem
superfície neste produto não ganha linha: não há backend nem API
própria para auditar, a partida inteira roda no aparelho de quem
inspeciona o quintal.

- AUD-01 design e personalidade: PASSA, identidade de caderno de campo de agente de endemias conferida em `docs/DESIGN.md` e nos tokens de `src/styles.css`, com design-lint executado e aprovado sem valor cru novo nesta passada.
- AUD-02 layout visual: PASSA, rubrica de overflow e viewport exercitada pelo gate em `scripts/gate-visual.mjs` e pela regressão em `scripts/visual-regression.mjs` nos três tamanhos de tela, com a grade dos 8 focos em `src/extra-ui.js` sem corte.
- AUD-03 ux e navegação: PASSA, percurso dos 6 campos e da partida semanal conferido em `src/main.js` e `src/extra-ui.js`, estados carregando, vazio e erro com recuperação testados em `tests/ui-estados.test.js`.
- AUD-04 acessibilidade e performance: PASSA, axe em `scripts/axe-check.mjs`, teclado em `scripts/teclado-check.mjs`, orçamento em `scripts/performance-budget.mjs` e `lighthouserc.json`, com placar em role status e alvos de toque de 44px no CSS.
- AUD-05 front-end e código: PASSA, console silencioso em `scripts/console-check.mjs`, nenhum innerHTML em `src/ui.js` e `src/extra-ui.js`, lint executado nesta passada aprovando 44 arquivos e typecheck declarado em `package.json`.
- AUD-08 arsenal e referências: PASSA, cadeia referência, decisão e evidência registrada em `docs/ESPECIALISTAS.md` e em `docs/ARSENAL-2026-12-31.md`, com a decisão de jogo com estado e placar aplicada em `src/lib/extra.js`.
- AUD-09 cético e segunda verificação: PASSA, refutação independente tentada com 36 combinações de chuva, calor e reservatório em `tests/antecipatorios.test.js`, golden do exemplo fechando em 90 pontos e placar completo de 100 provado foco a foco.
