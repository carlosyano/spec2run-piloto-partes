# Relatório de riscos

## R-01 Possível dado pessoal real em código ou teste
Nível: A
**Em linguagem simples:** Uma varredura automática encontrou, no arquivo de testes da função de mascarar (tests/unit/mascara.test.ts), um número que tem o formato de um CPF com dígitos verificadores válidos (começa com 987; o resto foi escondido pela própria varredura). A varredura acusou duas ocorrências. Ter dígitos válidos não prova que o CPF pertence a alguém de verdade: números inventados também podem passar nessa conta. Mas a máquina não consegue saber se o número é inventado ou real. Por isso, o risco tem o nível mais alto.
**Prós de aceitar:** A SPEC diz que o repositório é sintético e que nenhum dado é real, e o DESIGN determina que os testes usem só valores inventados. Se o número foi inventado (o que é comum em testes que querem um "CPF válido" de exemplo), não há vazamento nenhum, e a entrega segue sem atraso. Nenhuma máquina indicou que o número foi copiado de uma pessoa real.
**Contras de aceitar:** Se o número for de uma pessoa real, um dado pessoal fica gravado no histórico do repositório, que é difícil de apagar depois, e pode ser visto por quem tem acesso ao código. Isso pode ter consequências legais (LGPD). Nenhuma máquina conferiu a origem do número. O revisor da parte 4 diz que os testes usam "números inventados, nunca dados reais", mas isso é a leitura dele, não uma verificação de origem. Antes de aceitar, alguém precisa confirmar quem criou o número e de onde ele veio. Outra opção é trocar o número por um que, com certeza, não seja um CPF válido.

## R-02 Tratamento de dado pessoal ou sensível
Nível: B
**Em linguagem simples:** A função trabalha com identificadores de 11 dígitos, como o CPF. A SPEC classifica esses dados como PESSOAIS. Mesmo depois de mascarado, o resultado (9 asteriscos e os 2 últimos dígitos) continua sendo parte de um dado pessoal para quem usa a função. A lista recomenda consultar o DPO e o Jurídico.
**Prós de aceitar:** A função existe justamente para proteger o dado: ela esconde a maior parte do número antes de ele aparecer em telas, logs ou relatórios. Segundo o parecer do revisor, o código não grava o valor recebido em log e as mensagens de erro não repetem o número. As máquinas conferiram a análise de segurança do código e os testes, e os dois passaram. A função não armazena nem envia o dado a ninguém.
**Contras de aceitar:** O que acontece com o resultado depois que a função devolve o valor fica com quem a chama, fora deste módulo, e não foi avaliado. A decisão de manter os 2 últimos dígitos vem do pedido, mas a adequação disso à política de privacidade da empresa não foi verificada por nenhuma máquina nem pelo DPO. Sem essa consulta, não se sabe se a máscara é suficiente para todos os usos pretendidos.

## R-03.1 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** A revisão foi feita em 4 partes, e cada revisor viu só uma parte do trabalho. O revisor do código (parte 1) não viu o teste de segurança. Ele pediu que esse teste confirme três coisas: o número não aparece na mensagem de erro, não é escrito na tela nem no registro do sistema, e isso vale tanto quando a função dá certo quanto quando ela recusa o valor.
**Prós de aceitar:** O revisor da parte 2, que leu o teste de segurança, descreve que ele confere exatamente isso: nada é escrito em registro nos casos de sucesso e de recusa, e as mensagens de erro não repetem o valor. As máquinas registram os testes como OK. Na prática, o que a parte 1 pediu foi visto pela parte 2.
**Contras de aceitar:** Nenhum revisor viu o código e o teste de segurança juntos. A ligação entre as duas partes foi feita só pela comparação dos pareceres, não por uma leitura conjunta. O próprio revisor da parte 2 diz que o teste detecta só as formas mais comuns de escrever em registro (ver R-03.4).

## R-03.2 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** O revisor do código não viu os testes da função que mascara. Ele pediu que esses testes cubram o exemplo pedido ("12345678901" vira "*********01"), a recusa de valores com 10 e 12 dígitos, a recusa de valores com letras, de texto vazio e de valores que não são texto. Os testes devem fazer isso sem depender do texto exato da mensagem de erro.
**Prós de aceitar:** O revisor da parte 4, que leu esses testes, confirma que eles conferem o exemplo pedido, a recusa de tamanhos errados, de letras, espaços, pontos, traço, sinais, dígitos de outros alfabetos e de valores que não são texto. O teste de mutação, que verifica se os testes realmente pegam erros no código, passou. Os testes também passaram.
**Contras de aceitar:** O parecer da parte 4 não cita de forma explícita o caso do texto vazio (""). Pelo que foi entregue, não sei dizer se esse caso está coberto na função de mascarar. A parte 3 diz que o texto vazio é recusado nas verificações auxiliares. Mais uma vez, nenhum revisor viu o código e esses testes ao mesmo tempo.

## R-03.3 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** O revisor do código não viu os testes das duas verificações auxiliares: a que confere "só algarismos" e a que confere "exatamente 11 caracteres". Ele pediu que esses testes cubram algarismos de outros alfabetos, texto vazio, tamanhos 10 e 12 e valores que não são texto.
**Prós de aceitar:** O revisor da parte 3, que leu esses testes, confirma que eles cobrem letras, pontos, traços, espaços, algarismos de outros alfabetos, texto vazio, tamanho errado e tipos inesperados, e que usam só números inventados. Os testes e o teste de mutação passaram.
**Contras de aceitar:** O revisor da parte 3 sugere casos que ainda faltam, como uma lista de 11 itens no lugar de texto e um texto muito longo. Ele não os considera defeito. Nenhum revisor viu o código das auxiliares e esses testes juntos.

## R-03.4 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** O teste de segurança só percebe quando a função escreve na tela ou no registro pelos caminhos mais comuns. Se o código usasse uma ferramenta de registro diferente, o teste não perceberia. Por isso, o revisor do teste pediu que alguém confirme, lendo o código, que ele não importa nada além do necessário e não usa nenhuma forma de registro.
**Prós de aceitar:** O revisor da parte 1, que leu o código, afirma que "nada do que a função recebe é gravado em log", e o DESIGN determina que o código de mascarar importe só o arquivo das verificações auxiliares e que esse arquivo não importe nada. A análise de segurança do código passou.
**Contras de aceitar:** O parecer da parte 1 não diz com todas as letras que conferiu a lista de imports nem cada forma alternativa de registro citada pela parte 2. Nenhuma máquina registrada fez essa verificação específica. A confirmação depende, então, da leitura do revisor da parte 1.

## R-03.5 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** Quando a função recusa um valor, ela gera um "erro", e esse erro costuma acabar no registro de quem chamou a função. O teste de segurança confere só o texto principal do erro. Um erro pode carregar outras informações anexas, e o teste não olha essas informações. O revisor pediu que alguém confirme, lendo o código, que o número não vai junto por nenhum desses outros caminhos.
**Prós de aceitar:** O DESIGN determina mensagens de erro com texto fixo, sem incluir o valor, e não prevê nenhuma informação anexa. O revisor da parte 1 afirma que a recusa vem "com uma mensagem de erro que não repete o número recebido".
**Contras de aceitar:** Nenhum teste e nenhuma máquina conferem as informações anexas ao erro. Se o código colocasse o número ali, o dado pessoal poderia acabar no registro de quem chama, e os testes não pegariam. O parecer da parte 1 não diz de forma explícita que olhou esse ponto.

## R-03.6 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** Os testes das verificações auxiliares só fazem sentido se o código tiver sido escrito como o DESIGN manda: as verificações respondem "sim" ou "não" sem travar, conferem o tipo do valor e aceitam só os algarismos comuns de 0 a 9. Esses testes também não verificam registro em log. O revisor da parte 3 pediu que quem leu o código confirme esses pontos.
**Prós de aceitar:** O revisor da parte 1 descreve que a função confere se o valor é texto, se tem só números e se tem 11 dígitos, e que nada é gravado em log. O teste de segurança da parte 2 cobre o registro em log de todas as funções. A compilação, a checagem de tipos, os testes e o teste de mutação passaram.
**Contras de aceitar:** O parecer da parte 1 não confirma em detalhe, por exemplo, que a regra aceita só os algarismos de 0 a 9 sem o modo que aceita outros alfabetos. Mesmo assim, a parte 3 diz que os testes recusam algarismos de outros alfabetos, e os testes passaram, o que indica que o código se comporta como pedido nesse ponto.

## R-03.7 Risco alto apontado pela revisão independente
Nível: B
**Em linguagem simples:** Os testes da função de mascarar confirmam que valores errados são recusados, mas não olham o texto da mensagem de erro, como o DESIGN decidiu. A garantia de que o número não aparece na mensagem depende de outro arquivo de teste (o de segurança) e do próprio código, que o revisor da parte 4 não viu.
**Prós de aceitar:** Não olhar o texto da mensagem foi uma escolha consciente do DESIGN, para que os testes não dependam de detalhes que a SPEC não fixou. A garantia de que o número não vaza fica no teste de segurança, que a parte 2 confirma conferir isso, e no código, que a parte 1 confirma usar mensagens sem o número.
**Contras de aceitar:** A proteção do dado pessoal na mensagem de erro fica concentrada em um só arquivo de teste. Se esse teste deixar de ser rodado ou for alterado no futuro, os testes de unidade não perceberiam uma mensagem que passasse a incluir o número.

## R-04 Melhorias sugeridas pela revisão independente
Nível: C
**Em linguagem simples:** Os revisores fizeram 11 sugestões de melhoria que, segundo eles, não impedem o uso. Entre as citadas no parecer: o número de dígitos escondidos e o tamanho do identificador estão escritos em lugares separados; os dois tipos de recusa só se distinguem pelo texto da mensagem; e faltam alguns casos extras de teste, como uma lista no lugar de texto, um texto muito longo e a medição de tempo com valores longos.
**Prós de aceitar:** Todas as partes aprovaram a entrega, e as máquinas não acusaram problema. As melhorias podem ficar para uma próxima tarefa sem bloquear esta.
**Contras de aceitar:** Se o tamanho do identificador mudar no futuro, será preciso ajustar dois lugares do código, e esquecer um deles pode gerar um resultado errado. Os casos de teste que faltam deixam a proteção um pouco menos firme. Não tenho a lista completa das 11 sugestões, então não posso dizer se alguma delas é mais séria do que as citadas no parecer.

## R-05 Dado real: só varredura por padrões
Nível: C
**Em linguagem simples:** A busca por dados reais (CPF, e-mail) no código foi feita só procurando formatos conhecidos nas linhas novas. Esse tipo de busca não sabe se um número pertence a uma pessoa de verdade e pode deixar passar dados em formatos diferentes.
**Prós de aceitar:** É uma busca barata e automática, e ela funcionou: foi ela que apontou o caso do R-01. Para o tipo de dado desta tarefa (CPF), o formato é bem previsível.
**Contras de aceitar:** Dados pessoais em outros formatos (nomes, endereços, CPF escrito de outra forma) não seriam encontrados. A busca também não resolve a dúvida do R-01: ela só aponta, não confirma.

## R-06 Gasto com IA não medido
Nível: C
**Em linguagem simples:** Não se sabe quanto custou o uso de IA nas etapas de construção do código, de escrita da SPEC e de desenho dos testes, porque esses agentes não informaram o custo.
**Prós de aceitar:** Isso não afeta o funcionamento nem a segurança da função entregue.
**Contras de aceitar:** O PO não consegue comparar o custo real desta entrega com o valor que ela traz, nem acompanhar o orçamento de IA desta tarefa.

## R-07 Verificações que não rodaram
Nível: C
**Em linguagem simples:** Quatro verificações não foram feitas: publicar a função em um ambiente (DEPLOY), testar rapidamente se ela funciona depois de publicada (SMOKE), testar como desfazer a publicação (ROLLBACK) e conferir as licenças de componentes de terceiros (LICENCAS).
**Prós de aceitar:** A função é um pedaço de biblioteca, sem tela nem serviço próprio, e o DESIGN diz que não há dependências novas. Isso reduz a importância da publicação e da checagem de licenças nesta entrega. Compilação, testes, tipos, dependências vulneráveis e análise de segurança passaram.
**Contras de aceitar:** Não há prova de que a função funciona no ambiente real nem de que a publicação pode ser desfeita com segurança se algo der errado. As licenças não foram conferidas por máquina. A ausência de dependências novas é uma afirmação do DESIGN, não uma verificação.

## O que não foi verificado
- **R-05 (NV_DADO_REAL_PADROES):** a presença de dado pessoal real foi verificada só por busca de formatos (CPF e e-mail) nas linhas novas. Na prática, ninguém confirmou se o número apontado no R-01 é inventado ou real, e dados em outros formatos não seriam detectados.
- **R-06 (NV_GASTO_NAO_MEDIDO):** o custo de IA das etapas BUILDER, SPECIFIER e TEST_DESIGNER não foi medido. Na prática, não se sabe quanto esta entrega custou.
- **R-07 (NV_PASSOS_NAO_RODADOS):** publicação (DEPLOY), teste após publicação (SMOKE), reversão (ROLLBACK) e checagem de licenças (LICENCAS) não rodaram. Na prática, a função só foi verificada no ambiente de testes, não em uso real, e não há prova de que uma eventual publicação possa ser desfeita.

Além disso, a revisão foi dividida em 4 partes, e nenhum revisor viu o código e os testes ao mesmo tempo (ver R-03.1 a R-03.7). A coerência entre as partes foi inferida comparando os pareceres, não verificada por uma leitura conjunta.

## Custo de não seguir adiante (estimativa da IA)
Isto é uma estimativa minha, não uma evidência. Se a entrega não seguir, o sistema continua sem uma forma padronizada de esconder identificadores como o CPF em telas, logs e relatórios. Cada parte do sistema que precisar exibir esse dado teria de fazer a sua própria versão, com mais chance de erro e de expor o número inteiro. O trabalho já feito (SPEC, DESIGN, código, testes e revisão) ficaria parado. Retomá-lo depois tem um custo, mas provavelmente baixo, porque a função é pequena e não tem dependências.

Por outro lado, a função é pequena e, pelo que consta, nada depende dela com urgência. Adiar para resolver a dúvida do R-01 (confirmar que o número do teste é inventado ou trocá-lo) deve custar pouco tempo. Não tenho informação sobre prazos ou sobre quem está esperando por esta função, então não sei dizer se há perda concreta para o negócio com um atraso curto.
