# Relatório de riscos

## R-01 Possível dado pessoal real em código ou teste
Nível: A
**Em linguagem simples:** Uma varredura automática encontrou, no arquivo de testes da função de mascarar (tests/unit/mascara.test.ts), um número que tem o formato de um CPF válido (os dígitos finais "batem" com a conta do CPF; começa com 987). Isso não prova que o número é de uma pessoa real: pode ser um número inventado que, por acaso ou de propósito, passa na conta. Mas, se for de alguém, um dado pessoal real ficaria gravado no repositório. O achado aparece duas vezes no mesmo arquivo.
**Prós de aceitar:** Se o número for inventado, os testes continuam como estão e a entrega segue sem retrabalho. As máquinas registraram que os testes e o teste de mutação passaram, então o comportamento conferido não depende de trocar esse número. A SPEC diz que o repositório é sintético e que nenhum dado é real, e o DESIGN pede só valores sintéticos.
**Contras de aceitar:** Ninguém confirmou que o número é inventado: a varredura só reconhece o formato, não a origem. Se for de uma pessoa real, o CPF fica exposto no histórico do repositório (e apagar do histórico depois é trabalhoso). Como a tarefa trata justamente de proteger CPF, aceitar sem confirmar contradiz o propósito dela. Trocar o número por um que não passe na conta do CPF tende a ser uma mudança pequena, mas isso é uma suposição; não foi medido.

## R-02 Tratamento de dado pessoal ou sensível
Nível: B
**Em linguagem simples:** A SPEC declara que a função lida com dado pessoal (um identificador como o CPF). A função não guarda nem envia o número; ela só devolve uma versão escondida, com os 2 últimos dígitos à mostra. Ainda assim, qualquer código que trate CPF entra no tema de proteção de dados, e a lista indica consultar o DPO e o Jurídico.
**Prós de aceitar:** A função existe para reduzir a exposição do CPF em telas, registros e relatórios. Pelo parecer do revisor (parte 1), ela não grava o valor em log e as mensagens de erro não repetem o número. As máquinas registraram como OK a análise de segurança do código e a busca por senhas e chaves.
**Contras de aceitar:** O resultado mascarado ("*********01") ainda é um pedaço de dado pessoal; o que quem chama a função faz com ele fica fora desta entrega. Não há registro de que o DPO ou o Jurídico tenham sido consultados. A decisão sobre quantos dígitos mostrar é de negócio e não foi avaliada do ponto de vista jurídico.

## R-03.1 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** A revisão foi feita em 4 partes, e cada revisor viu só a sua parte. Quem revisou o código (parte 1) não viu o teste de segurança e pediu que ele confirmasse duas coisas: que o número não aparece na mensagem de erro e que nada é escrito na tela ou no registro do sistema, tanto quando dá certo quanto quando dá erro.
**Prós de aceitar:** O revisor da parte 2, que viu esse teste, descreve que ele confere exatamente essas duas coisas, nos dois caminhos. As máquinas registraram que os testes passaram.
**Contras de aceitar:** Nenhum revisor viu código e teste juntos; a ligação entre as partes depende de juntar os pareceres. O próprio revisor da parte 2 admite limites do teste (ver R-03.4 e R-03.5).

## R-03.2 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** O revisor do código não viu os testes da função de mascarar e listou o que eles precisam cobrir: o exemplo "12345678901" virar "*********01", recusa de valores com 10 ou 12 dígitos, recusa de valor com letra, de texto vazio e de valor que não é texto.
**Prós de aceitar:** O revisor da parte 4, que viu esses testes, descreve que eles cobrem o exemplo pedido, os tamanhos errados, letras, espaços, pontos, traço, sinais, algarismos de outros alfabetos e valores que não são texto. As máquinas registraram testes e teste de mutação OK.
**Contras de aceitar:** O parecer da parte 4 não cita explicitamente o caso do texto vazio; não sei dizer, só por ele, se esse caso está testado. Os testes conferem que há erro, mas não qual erro (escolha registrada no DESIGN).

## R-03.3 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** O revisor do código não viu os testes das duas verificações auxiliares (se o valor tem só algarismos de 0 a 9 e se tem 11 caracteres) e listou o que eles precisam cobrir.
**Prós de aceitar:** O revisor da parte 3, que viu esses testes, descreve que eles recusam letras, pontos, traços, espaços, algarismos de outros alfabetos, texto vazio, tamanho errado e tipos inesperados, sem travar. As máquinas registraram os testes como OK.
**Contras de aceitar:** O revisor da parte 3 aponta casos que faltam (uma lista com 11 itens no lugar de texto; um texto muito longo), tratados por ele como melhoria, não defeito.

## R-03.4 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** O teste de segurança só detecta as formas mais comuns de escrever em registro. Se o código usasse outra ferramenta de registro, o teste não perceberia. Por isso a garantia depende de alguém ter olhado o código e confirmado que ele não usa nenhuma.
**Prós de aceitar:** O revisor da parte 1, que viu o código, afirma que nada do que a função recebe é gravado em log. O DESIGN prevê que os arquivos não importam nada além do necessário. A análise de segurança do código foi registrada como OK.
**Contras de aceitar:** O parecer da parte 1 não diz, com estas palavras, que conferiu a ausência de outros imports ou ferramentas de registro; a afirmação é geral. Nenhuma máquina conferiu especificamente "nenhum import extra".

## R-03.5 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** O teste confere só o texto da mensagem de erro. Um erro pode carregar outras informações junto (por exemplo, uma "causa" anexada). Se o número fosse junto por esse caminho, ele poderia acabar no registro de quem chama a função, e o teste não perceberia.
**Prós de aceitar:** O DESIGN define mensagens de erro fixas que nunca incluem o valor, e o revisor da parte 1 diz que a mensagem não repete o número recebido.
**Contras de aceitar:** Nenhum parecer diz explicitamente que o erro não leva o valor em outras propriedades, e nenhuma máquina conferiu isso. Não sei se isso foi verificado.

## R-03.6 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** Os testes das verificações auxiliares só fazem sentido se o código for como o DESIGN descreve (verificações que respondem sim/não sem lançar erro e aceitam só algarismos de 0 a 9). O revisor desses testes não viu o código e pediu que a parte 1 garantisse isso, e também a ausência de log.
**Prós de aceitar:** Os testes passaram contra o código real (registro das máquinas), o que indica que o comportamento testado existe. O revisor da parte 1 descreve que a função confere se o valor é texto, se tem só números e se tem 11 dígitos, e que nada é gravado em log.
**Contras de aceitar:** Os pareceres não confirmam detalhes do desenho (por exemplo, a forma exata da regra de algarismos). A cobertura disso vem dos testes, não de um revisor que viu código e teste juntos.

## R-03.7 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** Os testes da função de mascarar conferem que há erro, mas não olham a mensagem. A garantia de que o número não vaza pela mensagem de erro depende de outro teste (o de segurança) e do código, que este revisor não viu.
**Prós de aceitar:** O teste de segurança, segundo o revisor da parte 2, confere que a mensagem de erro nunca repete o valor; o revisor da parte 1 confirma que as mensagens não repetem o número. Os testes passaram.
**Contras de aceitar:** É a mesma dependência entre partes das demais R-03: a conclusão vem de juntar pareceres separados. Vale o limite já citado em R-03.5 (só o texto da mensagem é conferido).

## R-04 Melhorias sugeridas pela revisão independente
Nível: C
**Em linguagem simples:** A revisão sugeriu 11 melhorias que não impedem o uso, como mais casos de teste (lista no lugar de texto, texto muito longo, tempo gasto) e deixar o tamanho do identificador e a quantidade de dígitos escondidos num só lugar do código.
**Prós de aceitar:** A entrega segue agora; segundo os revisores, nenhuma dessas melhorias corrige defeito existente.
**Contras de aceitar:** Se ficarem para depois e forem esquecidas, a proteção fica um pouco menos firme e uma mudança futura no tamanho do identificador exigiria ajustar dois pontos.

## R-05 Dado real: só varredura por padrões
Nível: C
**Em linguagem simples:** A busca por dados reais (CPF, e-mail) foi feita só procurando formatos conhecidos nas linhas novas. Ela não sabe se um número pertence a alguém; também pode deixar passar dado pessoal em formato diferente.
**Prós de aceitar:** A varredura encontrou o caso de R-01, o que mostra que ela funciona para o formato de CPF.
**Contras de aceitar:** Dado pessoal em outro formato (nome, telefone, endereço) não seria detectado; e a varredura não resolve se o número de R-01 é real.

## R-06 Gasto com IA não medido
Nível: C
**Em linguagem simples:** Não foi informado quanto custou o uso de IA em três papéis (BUILDER, SPECIFIER, TEST_DESIGNER). O custo total desta entrega, portanto, não é conhecido.
**Prós de aceitar:** Não afeta o funcionamento nem a segurança da função.
**Contras de aceitar:** O PO não sabe o custo real da entrega, o que atrapalha comparar custos e planejar orçamento.

## R-07 Verificações que não rodaram
Nível: C
**Em linguagem simples:** Quatro etapas não rodaram: publicação (DEPLOY), teste rápido depois de publicar (SMOKE), volta à versão anterior (ROLLBACK) e conferência de licenças (LICENCAS).
**Prós de aceitar:** A entrega é uma função de biblioteca, sem dependências novas segundo o DESIGN, o que reduz o peso da falta de deploy e smoke. A verificação de dependências vulneráveis foi registrada como OK.
**Contras de aceitar:** Ninguém conferiu a função funcionando num ambiente publicado nem a possibilidade de desfazer a publicação. A conferência de licenças não rodou; não sei se há alguma pendência de licença.

## O que não foi verificado
- **R-05 (NV_DADO_REAL_PADROES):** a busca por dados reais só olhou formatos de CPF e e-mail. Na prática, não há garantia de que não exista outro dado pessoal real, nem de que o número apontado em R-01 seja inventado.
- **R-06 (NV_GASTO_NAO_MEDIDO):** o custo de IA de BUILDER, SPECIFIER e TEST_DESIGNER não foi informado. Na prática, o custo total da entrega é desconhecido.
- **R-07 (NV_PASSOS_NAO_RODADOS):** DEPLOY, SMOKE, ROLLBACK e LICENCAS não rodaram. Na prática, a função só foi conferida em testes automáticos; não foi vista publicada, não houve ensaio de desfazer a publicação e as licenças não foram checadas.
- Além disso (não é item NV_, mas é limite da evidência): nenhum revisor viu código e testes juntos; as conclusões das R-03 dependem de juntar os pareceres das 4 partes.

## Custo de não seguir adiante (estimativa da IA)
Isto é estimativa minha, não evidência. Se a entrega não seguir, o negócio continua sem uma forma padronizada de esconder o CPF em telas, registros e relatórios; quem precisar disso tende a improvisar, com risco de exposição maior do que o da função entregue. A função é pequena e, pelo que os pareceres e as máquinas registram, está testada; segurar a entrega por um tempo curto, para confirmar R-01 (trocar o número suspeito por um claramente inventado) e consultar o DPO/Jurídico (R-02), provavelmente custa pouco. Não tenho dado sobre prazos, uso previsto ou impacto financeiro, então não sei estimar o tamanho da perda. O PO não deve tomar este bloco como argumento para aceitar: ele é só uma referência.
