# DESIGN: Mascarar identificador de 11 dígitos (RF-002)

## Componentes
- `src/digitos.ts`: funções puras de validação (predicados), sem estado, sem I/O e sem efeitos colaterais.
  - `somenteDigitos(valor: string): boolean`: devolve true se `valor` é string não vazia formada só pelos caracteres ASCII "0" a "9" (regex `/^[0-9]+$/`, sem flag `u`). Não lança erro: devolve false para "" e para entrada que não é string (checagem `typeof`).
  - `tamanhoValido(valor: string): boolean`: devolve true se `valor` é string com exatamente 11 caracteres (constante `TAMANHO_IDENTIFICADOR = 11`). Não lança erro: devolve false para entrada que não é string.
- `src/mascara.ts`: `mascarar(valor: string): string` (RF-002), que valida com as auxiliares de `./digitos.js` e monta o resultado:
  1. `typeof valor !== 'string'` -> `throw new TypeError('valor deve ser texto')` (defesa de entrada externa, ADR-004).
  2. `!somenteDigitos(valor)` -> `throw new Error('valor deve conter somente dígitos')` (ERR-002).
  3. `!tamanhoValido(valor)` -> `throw new Error('valor deve ter 11 dígitos')` (CA-003).
  4. Devolve `'*'.repeat(9) + valor.slice(-2)` (CA-002).
- Cada uma das três funções (mascarar, somenteDigitos, tamanhoValido) tem comentário JSDoc com uso, parâmetro, retorno e erros (`@throws` em `mascarar`; "não lança" nas auxiliares), como pede o RF-002.
- `mascara.ts` importa só `./digitos.js`; `digitos.ts` não importa nada. Nenhum módulo faz I/O nem log.
- Riscos (dúvidas de negócio que este DESIGN não decide, para o PO confirmar no L1):
  - A SPEC não define o que ocorre com entrada que não é texto. Este DESIGN lança `TypeError` (decisão técnica de validação de entrada, ADR-004); se o PO quiser outro comportamento, muda só o passo 1 de `mascarar`.
  - A SPEC não fixa a ordem de validação nem os textos das mensagens. A ordem acima (tipo, dígitos, tamanho) e os textos são escolha técnica; por isso os testes de CA-003 e ERR-002 só verificam que há erro, sem depender da mensagem nem de qual erro prevalece quando o valor tem tamanho errado e não dígitos ao mesmo tempo. A string vazia "" lança erro (cai em ERR-002 por esta ordem).
  - RNF-001 está como SHOULD na SPEC, mas a revisão apontou que o pedido o trata como regra absoluta. Este DESIGN o trata como obrigatório (ADR-001); não há custo em cumpri-lo por completo.
  - Não há validação de dígito verificador: o CA-002 usa "12345678901", que não é CPF válido, e a SPEC não pede essa verificação.

## Dados
- `valor`: identificador de 11 dígitos (ex.: CPF). DADO PESSOAL. Existe só em memória, como parâmetro das funções, durante a chamada. Não é armazenado, registrado em log, enviado a terceiros nem incluído em mensagens de erro.
- Retorno de `mascarar`: string de 11 caracteres com 9 "*" e os 2 últimos dígitos; continua sendo dado pessoal parcial para quem chama, cujo tratamento fica fora deste módulo.
- Testes usam só valores sintéticos ("12345678901" e variações), nunca identificador real.

## Decisões
- ADR-001 (RNF-001) Nenhuma função chama `console.*`, `process.stdout.write`, `process.stderr.write` nem qualquer logger, e as mensagens de erro são textos fixos que nunca interpolam `valor`. Alternativas: logar o valor mascarado para depuração; incluir o valor na mensagem de erro. Por quê: a mensagem de exceção costuma ir parar no log de quem chama (achado da revisão da SPEC), o que derrotaria o RNF-001 com dado pessoal; texto fixo elimina o vazamento sem custo.
- ADR-002 (RF-002) Documentação em JSDoc (`/** ... @param @returns @throws */`) imediatamente acima de cada função exportada. Alternativas: comentário de linha `//`; documentação separada em README. Por quê: fica junto do código, é lida pelo editor e pelo `tsc`, e torna a exigência de documentação do RF-002 verificável por inspeção.
- ADR-003 (RF-002) `somenteDigitos` aceita só ASCII "0"-"9" via `/^[0-9]+$/` e devolve false para "" e para não-string; as auxiliares são predicados que não lançam, e o erro fica a cargo de `mascarar`. Alternativas: `/^\d+$/u`; lançar erro dentro das auxiliares. Por quê: evita aceitar dígitos Unicode não ASCII (achado da revisão); predicados simples são fáceis de testar e mantêm um só ponto de lançamento de erro.
- ADR-004 (RF-002, RNF-001) `mascarar` checa `typeof valor === 'string'` antes de qualquer uso e lança `TypeError` com texto fixo, seguindo o padrão de `src/texto.ts`. Alternativas: confiar só no tipo do TypeScript; converter com `String(valor)`. Por quê: o tipo do TypeScript some em tempo de execução e entrada externa precisa ser validada (regra de segurança); converter chamaria `toString` de objetos arbitrários. É escolha técnica, apontada como risco para o PO.
- ADR-005 (RF-002) Sem dependências novas e mesmo padrão de `src/texto.ts`: módulo ESM, import com sufixo `.js` (`./digitos.js`), funções nomeadas exportadas, testes com o vitest já presente no `package.json`. Alternativas: biblioteca de validação de CPF; export default ou classe utilitária. Por quê: a regra é trivial, a SPEC não pede dígito verificador, e dependência nova só aumenta a superfície; consistência com `"type": "module"`.

## Arquivos previstos
- src/digitos.ts
- src/mascara.ts

## Ameaças
- AME-001 Exposição de dado pessoal em log (o valor recebido vai para `console` ou para o log de quem chama via mensagem de exceção). Mitigação: ADR-001; nenhuma chamada de log; mensagens de erro fixas sem o valor; teste de segurança que verifica que a mensagem de erro não contém o valor e que `console`, `process.stdout.write` e `process.stderr.write` não são chamados.
- AME-002 Entrada maliciosa ou inesperada (tipo que não é string, objeto com `toString`, dígitos Unicode não ASCII, espaços ou caracteres de controle). Mitigação: ADR-003 e ADR-004; checagem `typeof` antes de qualquer uso; regex ASCII ancorada `^...$`; sem `eval` nem regex construída dinamicamente.
- AME-003 Abuso de recurso com string muito longa (ReDoS ou custo de CPU). Mitigação: regex `/^[0-9]+$/` sem grupos aninhados (sem backtracking catastrófico), custo O(n) num passe; qualquer tamanho diferente de 11 é recusado.
- AME-004 Vazamento do valor completo pela saída (máscara errada revelando mais dígitos). Mitigação: resultado montado com 9 asteriscos fixos + `slice(-2)` só depois de validado o tamanho 11; teste de unidade confere comprimento 11 e os 9 primeiros caracteres iguais a "*".
- AME-005 Segredos no código. Mitigação: o módulo não usa credencial, chave nem configuração; nada a guardar.
- Autenticação/autorização: não se aplica (funções puras de biblioteca, sem recurso protegido); quem pode ver o valor sem máscara é controle de quem chama.

## Plano
1. Criar `src/digitos.ts` com `somenteDigitos` e `tamanhoValido` documentadas em JSDoc (ADR-002, ADR-003, ADR-005). Testes: unidade ("12345678901" -> true nas duas; "1234a678901" e "" -> false em `somenteDigitos`; dígito Unicode não ASCII -> false; 10 e 12 caracteres -> false em `tamanhoValido`; não-string -> false nas duas).
2. Criar `src/mascara.ts` com `mascarar`, importando de `./digitos.js` e validando na ordem tipo, dígitos, tamanho (ADR-001, ADR-002, ADR-004). Testes: unidade (CA-002: "12345678901" -> "*********01"; CA-003 com 10 e 12 dígitos -> erro; ERR-002 com "1234a678901" -> erro; "" -> erro; não-string -> `TypeError`; verificar só que há erro, sem depender do texto) e segurança (mensagem de erro não contém o valor; spies em `console`, `process.stdout.write` e `process.stderr.write` não são chamados, para RNF-001).
3. Conferir por inspeção os JSDoc das três funções e a ausência de chamadas de log; a máquina roda `npm run lint`, `npm run build`, `npm run typecheck:tests` e `npm test`. Testes: nenhum novo. Não há chamada externa nem processo assíncrono, então não há timeout, retentativa nem estado final de falha a declarar.
