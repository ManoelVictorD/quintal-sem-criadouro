# Modelo de ameacas: Quintal Sem Criadouro

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: Jogos.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://xqq68lyy2fz99jvug8hgsxv5a.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Catálogo de ameaças aplicado (A57 a A64)

Matriz conferida em 31/12/2026 contra a superfície real deste
produto: jogo educativo de inspeção de quintais em PWA estática,
sem backend, sem conta, sem coleta de dado de saúde e sem
localização de quem joga.

| Item | O que significa aqui | Controle existente ou motivo |
|---|---|---|
| A57 cobertura por catálogo | Ameaças do catálogo autoritativo cruzadas com as fontes de saúde pública que sustentam cada regra do jogo | Fatos com fonte e data em `src/lib/dados.js`, validade até 31/03/2027 e frescor que reprova vencido em `tests/frescor.test.js` |
| A58 ASVS por risco | Jogo estático sem login e sem dado pessoal pede nível básico de verificação, com atenção ao texto que a pessoa salva e importa | CSP restritiva e frame-buster em `index.html` e `public/frame-buster.js`, DOM só com createElement e textContent em `src/ui.js`, importação validada em `src/lib/store.js` |
| A59 LLM, agente e MCP | Não há modelo, agente nem ferramenta MCP: chuva, calor e focos entram por formulário e a partida é regra pura | Não aplicável por superfície inexistente: nenhum prompt é montado e `src/lib/extra.js` decide o placar de forma determinística e testada |
| A60 KEV e inventário | Dependência vulnerável conhecida explorada não pode ficar no lockfile do jogo publicado | `package-lock.json` versionado, Dependabot em `.github/dependabot.yml`, auditoria de dependências e secret scan nos workflows de `.github/workflows/` |
| A61 SLSA e proveniência | Release pública do jogo precisa de origem verificável para quem confia no placar e nas orientações | Workflow `.github/workflows/release.yml` gera SBOM SPDX e atestação de proveniência por tag, com verificação em `scripts/verificar-atestacao.sh` |
| A62 superfícies | A única superfície é a PWA no navegador do celular ou do computador de quem inspeciona | Service worker só do shell em `public/sw.js` e manifesto em `public/manifest.webmanifest`; desktop empacotado, IoT, nuvem e Kubernetes não aplicáveis por inexistentes |
| A63 humano | Golpe pode usar o tema dengue para pedir pagamento, visita falsa ou dado pessoal em nome de agente de endemias | O jogo nunca pede senha, CPF, cartão nem pagamento, alerta em `src/lib/regras.js` manda procurar atendimento de saúde em caso de sintoma e nenhum canal de contato é prometido |
| A64 detecção e resposta exercitada | Incidente aqui é orientação vencida na temporada, projeção trocada ou página fora do ar na semana crítica | Plano em `docs/INCIDENT-RESPONSE.md`, semanas salvas exportáveis e importáveis em JSON por `src/lib/store.js`, uptime e frescor agendados nos workflows |
