# DESIGN: Mascarar identificador de 11 dígitos (RF-002)

## Componentes
- `src/digitos.ts`: funções puras de validação, sem estado e sem efeitos colaterais.
  - `somenteDigitos(valor: string): boolean`: devolve true se `valor` não é vazio e contém só os caracteres ASCII "0" a "9" (regex `/^[0-9]+$/`, sem flag `u`). Não lança erro: devolve false para entrada que não é string (checagem `typeof`), para que a função exportada nunca quebre com entrada externa.
  - `tamanhoValido(valor: string): boolean`: devolve true se `valor` é string com exatamente 11 caracteres (constante `TAMANHO_IDENTIFICADOR = 11`). Não lança erro: devolve false para entrada que não é string.
- `src/mascara.ts`: `mascarar(valor: string): string`, que valida na ordem da NRN-001 e monta o resultado.
  1. `typeof valor !== 'string'` -> `throw new TypeError('valor deve ser texto')` (NERR-001).
  2. `!somenteDigitos(valor)` -> `throw new Error('valor deve conter somente dígitos')` (ERR-002).
  3. `!tamanhoValido(valor)` -> `throw new Error('valor deve ter 11 dígitos')` (CA-003).
  4. Devolve `'*'.repeat(9) + valor.slice(-2)` (NRN-002, CA-002).
- Cada função exportada tem comentário JSDoc com uso, parâmetro, retorno e erros (`@throws`), ou "não lança" para as auxiliares (NRF-002).
- Nenhum módulo importa nada além de `./digitos.js` (em `mascara.ts`); nenhum faz I/O.
- Riscos (dúvida de negócio, para o PO confirmar antes do L1): as mensagens exatas de erro, a checagem de tipo (NERR-001) e a ordem de validação (NRN-001) foram inferidas pela IA, segundo a revisão da SPEC; este DESIGN as segue como estão na SPEC. O comportamento das auxiliares com não-string (devolver false) é decisão técnica (ADR-003); se o PO preferir que lancem erro, muda só `src/digitos.ts`.

## Dados
- `valor`: identificador de 11 dígitos (ex.: CPF). DADO PESSOAL. Existe só em memória, como parâmetro das funções, durante a chamada. Não é armazenado, registrado em log, enviado a terceiros nem incluído em mensagens de erro.
- Retorno de `mascarar`: string mascarada com apenas os 2 últimos dígitos visíveis; continua sendo tratada como dado pessoal parcial por quem chama, mas não é responsabilidade deste módulo.
- Testes usam só valores sintéticos ("12345678901" e variações), nunca identificador real.

## Decisões
- ADR-001 (RNF-001) Nenhuma função chama `console.*`, `process.stdout.write`, `process.stderr.write` nem qualquer logger, e as mensagens de erro são textos fixos que não interpolam `valor`. Alternativas: logar o valor mascarado para depuração; incluir o valor na mensagem de erro. Por quê: a mensagem de exceção costuma ir parar no log de quem chama (achado da revisão da SPEC); texto fixo elimina o vazamento e mantém os textos exigidos por CA-003, ERR-002 e NERR-001.
- ADR-002 (NRF-002) Documentação em JSDoc (`/** ... @param @returns @throws */`) imediatamente acima de cada função exportada. Alternativas: comentário de linha `//`; documentação separada em README. Por quê: JSDoc fica junto do código, é lido pelo editor e pelo `tsc`, e torna o NCA-005 verificável por inspeção.
- ADR-003 (RF-002, NRF-001) `somenteDigitos` aceita só ASCII "0"-"9" via `/^[0-9]+$/` e devolve false para "" e para não-string. Alternativas: `/^\d+$/u`; lançar erro dentro da auxiliar. Por quê: evita aceitar dígitos Unicode não ASCII (achado da revisão); com "" -> false, a string vazia cai em ERR-002 pela ordem da NRN-001; devolver false em vez de lançar mantém as auxiliares como predicados simples e deixa o erro a cargo de `mascarar`.
- ADR-004 (RF-002) Sem dependências novas: só TypeScript e o vitest já presentes no `package.json`. Alternativas: biblioteca de validação de CPF. Por quê: a regra é trivial e a SPEC não pede dígito verificador; dependência nova aumenta a superfície sem ganho.
- ADR-005 (RF-002) O código segue o padrão de `src/texto.ts`: módulo ESM, import com sufixo `.js` (`./digitos.js`), funções nomeadas exportadas. Alternativas: export default; classe utilitária. Por quê: consistência com o repositório e com `"type": "module"`.

## Arquivos previstos
- src/digitos.ts
- src/mascara.ts

## Ameaças
- AME-001 Exposição de dado pessoal em log (o valor recebido acaba em `console` ou em log de quem chama via mensagem de exceção). Mitigação: ADR-001; nenhuma chamada de log; mensagens de erro fixas sem o valor; teste de segurança que verifica que a mensagem de erro não contém o valor e que `console` não é chamado.
- AME-002 Injeção/entrada maliciosa (tipo inesperado, objeto com `toString`, string com dígitos Unicode, caracteres de controle). Mitigação: checagem `typeof` antes de qualquer uso; regex ASCII ancorada `^...$`; sem `eval` nem construção dinâmica de regex.
- AME-003 Abuso de recurso com string muito longa (ReDoS ou custo de CPU). Mitigação: regex linear `/^[0-9]+$/` sem grupos aninhados (sem backtracking catastrófico); custo O(n) num único passe; a verificação de tamanho recusa qualquer valor diferente de 11.
- AME-004 Vazamento do valor completo pela saída (máscara errada que revela mais dígitos). Mitigação: resultado montado com 9 asteriscos fixos + `slice(-2)` só depois de validado o tamanho 11; teste de unidade garante comprimento 11 e os 9 primeiros caracteres iguais a "*".
- AME-005 Segredos no código. Mitigação: o módulo não usa credencial, chave nem configuração; nada a guardar.
- Autenticação/autorização: não se aplica (funções puras de biblioteca, sem acesso a recurso protegido); o controle de quem pode ver o valor sem máscara é de quem chama.

## Plano
1. Criar `src/digitos.ts` com `somenteDigitos` e `tamanhoValido` documentadas em JSDoc (ADR-002, ADR-003). Testes: unidade (NCA-001 a NCA-004, "" -> false, dígito Unicode não ASCII -> false, não-string -> false).
2. Criar `src/mascara.ts` com `mascarar`, importando de `./digitos.js` e validando na ordem da NRN-001 (ADR-001, ADR-005). Testes: unidade (CA-002, CA-003 com 10 e 12 dígitos, ERR-002 com "1234a678901", NERR-001 com number, "" -> ERR-002, resultado com 11 caracteres) e segurança (mensagem de erro não contém o valor; `vi.spyOn(console, ...)` e spies em `process.stdout.write`/`process.stderr.write` não são chamados — NCA-006).
3. Revisar por inspeção os comentários JSDoc e a ausência de chamadas de log (NCA-005, NCA-006), e rodar `npm run lint`, `npm run build`, `npm run typecheck:tests` e `npm test` (feito pela máquina). Testes: nenhum novo; o passo só confere os anteriores. Não há chamada externa nem processo assíncrono, então não há timeout nem retentativa a declarar.
