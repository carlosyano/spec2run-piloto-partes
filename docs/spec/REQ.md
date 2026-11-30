# REQ do piloto (sintético)

Fonte normativa do repositório de piloto do Spec2Run Light. Nenhum dado é real.

## Requisitos
- RF-001 Normalizar nomes para exibição (remover espaços repetidos e das pontas).
- RF-002 Mascarar um identificador de 11 dígitos, mostrando só os 2 últimos.
- RNF-001 Nenhuma função registra em log o valor que recebe.

## Critérios de aceite
- CA-001 (RF-001) Dado "  Ana   Maria " Quando normalizar Então "Ana Maria".
- CA-002 (RF-002) Dado "12345678901" Quando mascarar Então "*********01".
- CA-003 (RF-002) Dado um valor com menos ou mais de 11 dígitos Quando mascarar Então erro.

## Casos de erro
- ERR-001 (RF-001) valor que não é texto -> TypeError.
- ERR-002 (RF-002) valor com caracteres que não são dígitos -> erro de validação.
