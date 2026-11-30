# Revisão: código

## Achados
- [ALTO] src/mascara.ts e src/digitos.ts: os testes desta parte detectam log só por `console.*`, `process.stdout.write` e `process.stderr.write`. Um logger importado (ex.: biblioteca de log, `node:util.debuglog`, `console.dir`/`console.table`) passaria despercebido. A parte 1 precisa garantir, por inspeção, o que o ADR-001 exige: nenhum import além de `./digitos.js` em `mascara.ts`, nenhum import em `digitos.ts` e nenhuma chamada de log de qualquer tipo.
- [ALTO] src/mascara.ts: o teste de mensagem confere só `erro.message`. A parte 1 precisa garantir que o valor também não vá em outras propriedades do erro (`cause`, campos próprios), já que o erro inteiro costuma ir para o log de quem chama (AME-001).
- [MELHORIA] tests/security/rnf001.test.ts: os testes de mensagem não conferem `erro.cause` nem as propriedades próprias do erro; um `expect(JSON.stringify({ ...erro, cause: erro.cause })).not.toContain(valor)` cobriria o vazamento do valor por esse caminho.
- [MELHORIA] tests/security/rnf001.test.ts: `espionarSaidas` não cobre `console.dir`, `console.table` nem `console.assert`; somá-los fecha a lista de saídas do console.
- [MELHORIA] tests/security/rnf001.test.ts: falta um caso com objeto que tenha `toString` (AME-002), para mostrar que `mascarar` lança `TypeError` sem chamar `toString`, e o caminho de erro da string vazia ("") não entra no teste das espias.
- [MELHORIA] tests/security/rnf001.test.ts: o teste "erro da string vazia tem mensagem útil sem dado pessoal" confere só que a mensagem não está vazia; o título promete mais do que verifica (com "" não há valor para procurar na mensagem). Convém ajustar o título.

VEREDITO: APROVADO
