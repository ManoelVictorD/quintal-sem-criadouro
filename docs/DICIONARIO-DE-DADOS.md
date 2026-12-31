# Dicionario de dados: Quintal Sem Criadouro

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| cenário | select | formulario da pessoa | Cenário da semana |
| chuva | select | formulario da pessoa | Chuva prevista na semana |
| calor | select | formulario da pessoa | Calor da semana |
| focos | numero | formulario da pessoa | Focos com água parada que você já viu |
| caixa | select | formulario da pessoa | Caixa de água e reservatórios |
| equipe | select | formulario da pessoa | Quem inspeciona com você? |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
