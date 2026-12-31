# Resposta a incidente: Quintal Sem Criadouro

1. Confirmar o sintoma na página publicada e no CI do HEAD atual.
2. Se for regra errada ou fonte vencida, corrigir `src/lib/dados.js` e `src/lib/regras.js`, rodar os gates locais e publicar correcao no mesmo dia.
3. Se for vazamento ou abuso, lembrar: não ha backend nem coleta; o dado salvo vive no aparelho da pessoa.
4. Canario disparado: registrar data e origem do alerta, conferir cópia indevida e não acessar a URL de novo.
5. Comunicar no README e no CHANGELOG o que mudou, com fonte e data.
