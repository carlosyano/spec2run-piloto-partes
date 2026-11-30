# SPEC: Mascarar identificador de 11 dígitos (RF-002)

Nível: ELEVADO
Dados: PESSOAL

## Contexto
Um identificador de 11 dígitos (ex.: CPF) não deve aparecer por inteiro em telas, logs ou relatórios. Para exibição parcial, mascarar(valor) troca os 9 primeiros dígitos por "*" e mantém apenas os 2 últimos. As funções de validação ficam em src/digitos.ts e nenhuma função registra em log o valor recebido. Repositório sintético: nenhum dado é real.

## Requisitos
- RF-002 [FUNCIONAL][MUST][USUARIO] mascarar(valor) em src/mascara.ts recebe um identificador de 11 dígitos (string) e devolve uma string com os 9 primeiros dígitos substituídos por "*" e os 2 últimos mantidos.
- RNF-001 [SEGURANCA][MUST][USUARIO] Nenhuma função registra em log o valor que recebe.
- NRF-001 [FUNCIONAL][MUST][USUARIO] src/digitos.ts exporta somenteDigitos e tamanhoValido, usadas por mascarar para validar o valor.
- NRF-002 [NAO_FUNCIONAL][MUST][USUARIO] Cada função (mascarar, somenteDigitos, tamanhoValido) é documentada com comentário descrevendo o uso e os erros que lança.

## Regras de negócio
- NRN-001 (RF-002) mascarar valida na ordem: (1) valor é string; (2) valor contém somente dígitos; (3) valor tem 11 dígitos; só então mascara.
- NRN-002 (RF-002) o resultado tem 11 caracteres: 9 asteriscos seguidos dos 2 últimos dígitos do valor.

## Critérios de aceite
- CA-002 (RF-002) Dado "12345678901" Quando mascarar Então "*********01".
- CA-003 (RF-002) Dado um valor só com dígitos e tamanho diferente de 11 Quando mascarar Então Error("valor deve ter 11 dígitos").
- NCA-001 (NRF-001) Dado "12345678901" Quando somenteDigitos Então true.
- NCA-002 (NRF-001) Dado "1234a678901" Quando somenteDigitos Então false.
- NCA-003 (NRF-001) Dado "12345678901" Quando tamanhoValido Então true.
- NCA-004 (NRF-001) Dado "1234567890" Quando tamanhoValido Então false.
- NCA-005 (NRF-002) Dado o código de cada função Quando inspecionar Então cada função tem comentário descrevendo uso e erros lançados.
- NCA-006 (RNF-001) Dado o código de cada função Quando inspecionar Então nenhuma função faz chamada de log (console.*, process.stdout.write, process.stderr.write) com o valor recebido.

## Casos de erro
- ERR-002 (RF-002) valor com caracteres que não são dígitos -> Error("valor deve conter somente dígitos").
- NERR-001 (RF-002) valor que não é string -> TypeError("valor deve ser texto").

## Fora do escopo
- Formatação com pontos e traço (ex.: "123.456.789-01"); mascarar só aceita os 11 dígitos sem separadores.
- Identificadores com tamanho diferente de 11 dígitos (são recusados com erro, não mascarados).
- Armazenamento, envio a terceiros ou desmascaramento (revelar os dígitos ocultos).

## Perguntas abertas
Nenhuma.
