# Revisão: código

## Achados
- [MELHORIA] tests/unit/mascara.test.ts: o teste "CA-003 recusa string muito longa (AME-003)" só verifica que há erro, não que a recusa é rápida; para cobrir de fato o risco de abuso de CPU da AME-003, convém acrescentar um limite de tempo (por exemplo, o timeout do próprio `it`) ou registrar que o objetivo é só a recusa.
- [MELHORIA] tests/unit/mascara.test.ts: o teste "CA-002 é pura" apenas repete chamadas com as mesmas entradas; não prova ausência de estado nem de efeito colateral (isso cabe ao teste de segurança da parte 2). Pode ser renomeado para "determinística" para não prometer mais do que verifica.
- [ALTO] tests/unit/mascara.test.ts: os casos de erro (CA-003, ERR-002) usam só `toThrow()` sem conferir a mensagem, como o DESIGN decidiu; a garantia de que a mensagem de erro não inclui o valor recebido (RNF-001, ADR-001) depende de tests/security/rnf001.test.ts (parte 2) e do texto fixo das mensagens em src/mascara.ts (parte 1), que não vi.

VEREDITO: APROVADO
