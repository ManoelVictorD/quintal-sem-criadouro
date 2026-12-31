# Arquitetura: Quintal Sem Criadouro

```text
index.html (shell, CSP, formulario)
  src/main.js (fiacao: formulario, salvos, PWA, exemplo)
    src/lib/dados.js (fatos, fontes, campos, validade)
    src/lib/regras.js (regras puras deterministicas)
    src/lib/validators.js (saneamento de entrada)
    src/lib/store.js (localStorage só no aparelho)
    src/lib/relatório.js (resumo em texto puro)
    src/lib/pwa.js (selo, persistencia, sync periodico)
    src/lib/extra.js (lógica pura da secao Explorar)
    src/ui.js + src/extra-ui.js (DOM sem innerHTML)
public/sw.js (shell offline, network-first)
```

Regra de negocio nunca mora na UI. Entrada qualquer vira veredito ou erro legível, nunca excecao. Nenhum dado do usuário sai do aparelho.
