# SPEC: Mascarar identificador de 11 dígitos (RF-002)

Nível: ELEVADO
Dados: PESSOAL

## Contexto
Um identificador de 11 dígitos (ex.: CPF) não deve aparecer por inteiro em telas, logs ou relatórios. Para exibição parcial, mascarar(valor) troca os 9 primeiros dígitos por "*" e mantém apenas os 2 últimos. A validação fica em funções auxiliares de src/digitos.ts (somenteDigitos e tamanhoValido), usadas por mascarar. Repositório sintético: nenhum dado é real.

## Requisitos
- RF-002 [FUNCIONAL][MUST][USUARIO] mascarar(valor) em src/mascara.ts recebe um identificador de 11 dígitos (string) e devolve uma string com os 9 primeiros dígitos trocados por "*" e os 2 últimos mantidos; valida o valor com as funções auxiliares somenteDigitos e tamanhoValido de src/digitos.ts; cada função (mascarar, somenteDigitos, tamanhoValido) é documentada com comentário descrevendo o uso e os erros que lança.
- RNF-001 [SEGURANCA][SHOULD][USUARIO] Nenhuma função registra em log o valor que recebe.

## Critérios de aceite
- CA-002 (RF-002) Dado "12345678901" Quando mascarar Então "*********01".
- CA-003 (RF-002) Dado um valor com menos ou mais de 11 dígitos Quando mascarar Então erro.

## Casos de erro
- ERR-002 (RF-002) valor com caracteres que não são dígitos -> erro de validação.

## Fora do escopo
- Formatação com pontos e traço (ex.: "123.456.789-01"); mascarar só aceita os 11 dígitos sem separadores.
- Identificadores com tamanho diferente de 11 dígitos (são recusados com erro, não mascarados).
- Armazenamento, envio a terceiros ou desmascaramento (revelar os dígitos ocultos).

## Perguntas abertas
Nenhuma.
