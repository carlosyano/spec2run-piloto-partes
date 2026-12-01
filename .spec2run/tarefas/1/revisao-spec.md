# Revisão: spec

## Achados
- [MELHORIA] RNF-001: o requisito está como SHOULD, mas o pedido diz que ele "vale" e o docs/spec/REQ.md o escreve como regra absoluta ("Nenhuma função registra em log o valor que recebe"), sobre dado PESSOAL. Como não se pode criar critério novo (decisão do PO de não criar IDs), convém que o PO confirme se SHOULD é intencional ou se o RNF-001 deve ser tratado como obrigatório na revisão do código.
- [MELHORIA] RNF-001: o texto não cobre mensagens de erro. Uma exceção que inclua o valor recebido costuma acabar no log de quem chama, o que derrota o objetivo do RNF-001 com dado pessoal. Sugere-se deixar explícito, no próprio RNF-001 ou no Contexto, que as mensagens de erro não incluem o valor (o DESIGN já adota isso no ADR-001).
- [MELHORIA] ERR-002: não há critério de aceite Dado/Quando/Então que exercite o caso de erro. O texto do ERR-002 é verificável por si só (ex.: "1234a678901" -> erro), mas, sem novo ID permitido, vale indicar no próprio ERR-002 um exemplo de entrada para guiar o teste.
- [MELHORIA] RF-002 / CA-003 / ERR-002: a SPEC não define o caso da string vazia ("") nem qual erro prevalece quando o valor tem tamanho errado e também caracteres não dígitos. Como os dois casos devem lançar erro, basta registrar que qualquer erro serve, para evitar teste preso a uma ordem de validação que a SPEC não decidiu.
- [MELHORIA] ERR-002: "dígitos" não está definido como só os caracteres ASCII "0" a "9". Dígitos Unicode de outros alfabetos podem ser aceitos por validações com `\d`/Unicode. Sugere-se registrar que só "0"-"9" contam como dígito (o DESIGN já decidiu isso no ADR-003).
- [MELHORIA] RF-002: a SPEC não diz o que acontece se mascarar receber um valor que não é texto (ex.: número). O pedido e o REQ.md não tratam disso; se for definido, deve levar origem IA_INFERIDO ou IA_RECOMENDADO, ou ficar como pergunta aberta ao PO.
- [MELHORIA] Fora do escopo: convém registrar que não há validação de dígito verificador (o exemplo cita CPF e o CA-002 usa "12345678901", que não é um CPF válido), para que ninguém a acrescente como requisito.
- [MELHORIA] Rastreabilidade: o DESIGN atual (design.md) ainda cita NRF-001, NRF-002, NRN-001, NRN-002, NERR-001 e NCA-001 a NCA-006, que não existem mais nesta SPEC (removidos por decisão do PO). O DESIGN precisa ser refeito sobre esta SPEC antes da implementação.

VEREDITO: APROVADO
