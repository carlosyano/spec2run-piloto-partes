## O que mudou
Esta parte da revisão cobre só o teste de segurança da nova função que esconde um identificador de 11 dígitos (por exemplo, um CPF), deixando à vista só os 2 últimos dígitos. O teste confere que nenhuma das funções escreve na tela ou no registro do sistema o valor que recebe, tanto quando tudo dá certo quanto quando o valor é recusado. Ele também confere que as mensagens de erro nunca repetem o valor recebido, para que o dado pessoal não acabe gravado em registros por esse caminho.

## Riscos que sobraram
Não vi o código das funções nem os outros testes: eles estão nas partes 1 (o código que esconde e valida o identificador), 3 e 4 (testes de unidade) e foram revisados em separado. O teste desta parte só detecta as formas mais comuns de escrever em registro; uma ferramenta de registro própria passaria despercebida, então quem revisou a parte 1 precisa ter confirmado que o código não usa nenhuma. O teste também olha só o texto da mensagem de erro, e não outros dados que possam ir junto com o erro. Há melhorias pequenas sugeridas para deixar o teste mais completo, sem impedir o uso.

## Recomendação
O teste desta parte faz o que o desenho prevê para a regra de não registrar dado pessoal e não tem defeito que impeça a aprovação. A aprovação final depende das outras três partes.
RECOMENDAÇÃO: APROVAR
