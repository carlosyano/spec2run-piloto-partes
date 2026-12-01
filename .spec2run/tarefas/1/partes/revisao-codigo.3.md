# Revisão: código

## Achados
- [MELHORIA] tests/unit/digitos.test.ts: o teste de entrada que não é string em `tamanhoValido` usa número, null e undefined, que não têm `length` igual a 11. Falta um caso que só a checagem `typeof` do DESIGN (ADR-004/AME-002) rejeita, como um array de 11 elementos (`Array(11).fill('1')`) ou um objeto `{ length: 11 }`. Hoje uma implementação que confere só `valor?.length === 11` passaria no teste e aceitaria esses valores.
- [MELHORIA] tests/unit/digitos.test.ts: o caso `'1'.repeat(100000)` vai só para `tamanhoValido`. Repetir o caso em `somenteDigitos` (deve devolver true sem demora) exercitaria a mitigação de AME-003 (regex sem backtracking) na função que de fato usa a regex.
- [MELHORIA] tests/unit/digitos.test.ts: o comentário `// @trace RF-002 ERR-002 CA-003` fica acima do primeiro `describe` só. Os testes de `tamanhoValido` (CA-003) já estão cobertos por essa linha, mas a rastreabilidade ficaria mais clara com um `@trace` em cada bloco `describe`.
- [ALTO] tests/unit/digitos.test.ts: estes testes só servem se `src/digitos.ts` (parte 1, que eu não vi) exportar `somenteDigitos` e `tamanhoValido` como predicados que não lançam erro, com checagem `typeof` e regex ASCII `/^[0-9]+$/` sem flag `u`, como diz o DESIGN. A parte 1 precisa garantir isso. Ela também precisa garantir que não há registro em log do valor (RNF-001), porque este arquivo não testa log.

VEREDITO: APROVADO
