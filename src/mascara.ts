import { somenteDigitos, tamanhoValido } from './digitos.js';

const QUANTIDADE_OCULTA = 9;

/**
 * Mascara um identificador de 11 dígitos para exibição parcial.
 *
 * Uso: troca os 9 primeiros dígitos por "*" e mantém apenas os 2 últimos, por
 * exemplo `mascarar('12345678901')` devolve `'*********01'`. Não registra o
 * valor em log e as mensagens de erro são textos fixos, sem o valor recebido.
 *
 * @param valor Identificador de 11 dígitos, sem separadores.
 * @returns String de 11 caracteres com 9 "*" seguidos dos 2 últimos dígitos.
 * @throws {TypeError} Se `valor` não for texto.
 * @throws {Error} Se `valor` contiver algo que não seja dígito ASCII "0"-"9".
 * @throws {Error} Se `valor` não tiver exatamente 11 caracteres.
 */
export function mascarar(valor: string): string {
  if (typeof valor !== 'string') {
    throw new TypeError('valor deve ser texto');
  }
  if (!somenteDigitos(valor)) {
    throw new Error('valor deve conter somente dígitos');
  }
  if (!tamanhoValido(valor)) {
    throw new Error('valor deve ter 11 dígitos');
  }
  return '*'.repeat(QUANTIDADE_OCULTA) + valor.slice(-2);
}
