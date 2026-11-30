## O que mudou
Esta parte da revisão cobre só os testes automáticos das duas verificações básicas usadas antes de mascarar um identificador (como um CPF). A primeira confere se o valor tem só algarismos comuns de 0 a 9. A segunda confere se ele tem exatamente 11 caracteres. Os testes confirmam que valores com letras, pontos, traços, espaços, algarismos de outros alfabetos, texto vazio ou tamanho errado são recusados. Também confirmam que entradas de tipo inesperado são recusadas sem travar o sistema. Todos os testes usam números inventados, nunca dados reais.

## Riscos que sobraram
- Não vi o código que estes testes verificam nem os outros testes da tarefa. Eles estão em outras partes da revisão: as duas funções principais, o teste de segurança sobre registro em log e o teste da função que mascara. Quem revisou essas partes precisa confirmar que o código segue o planejado.
- Faltam alguns casos de teste que deixariam a proteção mais firme. Um deles é uma lista com 11 itens no lugar de um texto. Outro é um texto muito longo na verificação de algarismos. Não é defeito, mas vale acrescentar numa próxima melhoria.

## Recomendação
Os testes desta parte estão corretos, seguem o que foi pedido e não trazem dado real nem atalho para passar. As sugestões são complementos.
RECOMENDAÇÃO: APROVAR
