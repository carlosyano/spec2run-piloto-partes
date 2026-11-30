# Revisão: código

## Achados
- [ALTO] tests/security/rnf001.test.ts: esta parte não viu o teste de segurança. Ele precisa garantir o que o DESIGN pede na AME-001: verificar que a mensagem de erro de mascarar não contém o valor recebido e que console, process.stdout.write e process.stderr.write não são chamados, tanto no caminho de sucesso quanto nos de erro.
- [ALTO] tests/unit/mascara.test.ts: esta parte não viu os testes de mascarar. Eles precisam cobrir CA-002 ("12345678901" -> "*********01"), CA-003 (10 e 12 dígitos -> erro), ERR-002 ("1234a678901" -> erro), "" -> erro e não-string -> TypeError, sem depender do texto da mensagem nem da ordem de validação (risco já registrado no DESIGN).
- [ALTO] tests/unit/digitos.test.ts: esta parte não viu os testes das auxiliares. Eles precisam cobrir dígito Unicode não ASCII -> false em somenteDigitos (ADR-003), "" -> false, 10 e 12 caracteres -> false em tamanhoValido e não-string -> false nas duas.
- [MELHORIA] src/mascara.ts: a constante QUANTIDADE_OCULTA = 9 e o slice(-2) dependem implicitamente de TAMANHO_IDENTIFICADOR = 11 definido em src/digitos.ts (não exportado). Se o tamanho mudar um dia, a máscara pode revelar dígitos a mais ou a menos. Sugere-se derivar um do outro (por exemplo, exportar o tamanho e calcular a quantidade oculta). Hoje o comportamento está correto porque o tamanho 11 é validado antes de montar o resultado.
- [MELHORIA] src/mascara.ts: os erros de ERR-002 e CA-003 usam a classe genérica Error; quem chama só consegue distingui-los pelo texto da mensagem. A SPEC não exige distinção, então não bloqueia; uma classe própria (ou um código no erro) facilitaria o tratamento e a observação em produção sem expor o valor.

Conferido no diff desta parte, sem defeito encontrado: as três funções seguem o DESIGN (checagem de tipo, regex ASCII ancorada /^[0-9]+$/ sem flag u e sem risco de ReDoS, ordem tipo/dígitos/tamanho, resultado com 9 "*" mais os 2 últimos só depois de validado o tamanho); mensagens de erro são textos fixos sem o valor; não há chamada de log, I/O, import além de ./digitos.js, dependência nova, segredo nem supressão de alerta; as três funções têm JSDoc com uso, parâmetro, retorno e erros, como pede o RF-002. Autorização e concorrência não se aplicam (funções puras, sem estado).

VEREDITO: APROVADO
