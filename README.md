# Piloto do Spec2Run Light (repositório sintético)

Repositório para testar o Spec2Run Light de ponta a ponta antes de usá-lo no MinhaPesquisa. Mesma stack e versões do MinhaPesquisa (Node 24, TypeScript, Vitest 4, Stryker, ESLint), sem banco de dados. Nenhum dado é real.

- Já feito: RF-001 (`src/texto.ts`, testes em `tests/unit/`).
- Tarefa do piloto: RF-002 (mascarar identificador), descrita em `docs/spec/REQ.md`.

**Versão 1.4.** Antes do piloto, preencha em `.spec2run/config.json`: `aceite.delegacao` (identificador da delegação escrita do PO) e `papeis.<PAPEL>.plano` (`api_por_uso` ou `plano_pessoal`). A prévia (`comandos.PREVIA`) roda a função em Node; no modo `docker_local` o PO a executa com `python -P -m spec2run previa-local`.

## Montagem

O passo a passo está no Guia do Spec2Run Light, seção 11. Resumo:

1. Crie o repositório vazio no GitHub e copie esta pasta para ele (sem `node_modules` e `dist`).
2. Se veio do Google Drive, copie `templates/github-workflows/*.yml` para `.github/workflows/`.
3. Confira os modelos em `.spec2run/config.json` (padrão: DeepSeek V4 Pro no SPECIFIER, Qwen4-max no TEST_DESIGNER, DeepSeek V4.1 Flash no BUILDER, Claude no resto).
4. Commit na `main`; depois Environments, chaves, limites de gasto, regra da `main` e o rótulo `spec2run`.

Conferência local: `npm ci && npm run build && npm run lint && npm run typecheck:tests && npm test && npm run test:mutacao`.

## Texto da issue do piloto

Título: `Mascarar identificador (RF-002)`

```
Implementar o RF-002 de docs/spec/REQ.md: uma função mascarar(valor) em src/mascara.ts
que recebe um identificador de 11 dígitos e devolve o valor com todos os dígitos
trocados por "*", menos os 2 últimos.

Critérios: CA-002 e CA-003. Casos de erro: ERR-002. Vale também o RNF-001
(a função não pode registrar o valor em log).

Fora do escopo: formatação com pontos e traço, outros tamanhos de identificador.
```

Depois de abrir, marque a issue com o rótulo `spec2run` (a issue precisa ser escrita e marcada por você).
