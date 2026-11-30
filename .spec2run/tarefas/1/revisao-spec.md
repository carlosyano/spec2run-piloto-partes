# Revisão: spec

## Achados
- [MELHORIA] ERR-002: não há critério de aceite que exercite o caso de erro (ex.: Dado "1234a678901" Quando mascarar Então Error("valor deve conter somente dígitos")). Sugere-se um NCA para torná-lo verificável por teste, assim como para NERR-001 (ex.: Dado 12345678901 (number) Quando mascarar Então TypeError("valor deve ser texto")).
- [MELHORIA] NERR-001 / NRN-001: a checagem de tipo (TypeError) e a ordem de validação não constam do pedido nem de docs/spec/REQ.md; são inferências da IA. Não são requisitos com origem marcada, mas convém deixar explícito que vieram da IA (IA_INFERIDO) para o PO confirmar.
- [MELHORIA] CA-003 / ERR-002: os textos exatos das mensagens ("valor deve ter 11 dígitos", "valor deve conter somente dígitos") não vêm do pedido nem de REQ.md, que dizem apenas "erro". Aceitável como detalhamento, mas registrar como decisão inferida.
- [MELHORIA] RNF-001 / Casos de erro: além de não registrar em log, a SPEC deveria exigir que as mensagens de erro não incluam o valor recebido (dado pessoal), pois mensagens de exceção costumam acabar em logs de quem chama.
- [MELHORIA] NRF-001: o comportamento de somenteDigitos para string vazia ("") e para dígitos não ASCII (ex.: dígitos arábico-índicos, que `\d` com flag `u`/Unicode pode aceitar) não está definido. Sugere-se: somente "0"-"9" ASCII e "" -> false (cai em ERR-002), ou definir explicitamente que "" cai em CA-003.
- [MELHORIA] NRF-001: não está definido o que somenteDigitos e tamanhoValido fazem se receberem algo que não é string (lançam ou devolvem false). Como são exportadas, convém especificar.

VEREDITO: APROVADO
