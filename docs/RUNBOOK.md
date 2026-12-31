# Runbook: Quintal Sem Criadouro

- Publicar: push na main dispara CI e Deploy Pages; conferir Pages como usuário após o deploy.
- Frescor vencido: reconferir fontes, atualizar `src/lib/dados.js`, testes e CHANGELOG, publicar.
- CI vermelho: ler o job que falhou, corrigir a causa, nunca enfraquecer gate.
- Dependabot: revisar PR, não mergear sem rodar os gates.
- Rollback: republicar o commit anterior conhecido bom pela API, sem reescrever histórico.
