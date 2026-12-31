# Quintal Sem Criadouro

Jogo de inspeção de quintais e interiores em que chuva e calor mudam o risco dia a dia: eliminar, tampar, limpar e avisar são as decisões, cada foco tem explicação é o placar fecha por semana. Caso fonte: alerta do Ministério da Saúde de 17/12/2026 para risco de aumento de dengue e chikungunya com o El Niño.

**Usar agora:** https://manoelvictord.github.io/quintal-sem-criadouro/

## A dor

O criadouro é um pratinho, uma calha é uma caixa destampada que ninguém enxerga como risco.

O Ministério da Saúde publicou em 17/12/2026 nota recomendando intensificar prevenção e revisar planos de contingência; a projeção InfoDengue-Mosqlimate estima cerca de 866 mil casos prováveis na temporada 2026/2027, sem incluir o efeito do El Niño muito forte (Ministério da Saúde, Nota Informativa nº 15/2026; Fiocruz/InfoDengue, 06/11/2026).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo Jogos com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- Ministério da Saúde, Nota Informativa nº 15/2026, publicada em 17/12/2026: intensificar prevenção e revisar planos de contingência diante do risco de aumento de dengue e chikungunya com o El Niño (conferido em 2026-12-17).
- Fiocruz/InfoDengue-Mosqlimate, apresentado em 06/11/2026: cerca de 866 mil casos prováveis de dengue na temporada 2026/2027, intervalo de 569 mil a 1,6 milhão, pico em abril/2027, sem o efeito do El Niño muito forte (conferido em 2026-11-06).
- Ministério da Saúde, orientação de prevenção da dengue: o Aedes aegypti se reproduz em água parada limpa ou pouco suja é o ciclo de ovo a mosquito adulto pode fechar em cerca de uma semana em tempo quente, por isso a inspeção semanal quebra o ciclo (conferido em 2026-12-17).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://xqq68lyy2fz99jvug8hgsxv5a.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
