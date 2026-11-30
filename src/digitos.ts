/** Tamanho esperado de um identificador de 11 dígitos. */
const TAMANHO_IDENTIFICADOR = 11;

/**
 * Verifica se o valor contém apenas caracteres ASCII de "0" a "9".
 *
 * Uso: validação auxiliar de identificadores; devolve um booleano e nunca
 * registra o valor em log. Serve tanto para CPF quanto para qualquer entrada
 * que deva conter somente dígitos ASCII.
 *
 * @param valor Candidato a identificador numérico.
 * @returns `true` se for string não vazia formada só por "0"-"9"; `false`
 * para string vazia, caracteres não ASCII e qualquer entrada que não seja
 * string.
 * @throws Não lança erros.
 */
export function somenteDigitos(valor: string): boolean {
  if (typeof valor !== 'string') {
    return false;
  }
  return /^[0-9]+$/.test(valor);
}

/**
 * Verifica se o valor é string com exatamente 11 caracteres.
 *
 * Uso: validação auxiliar de identificadores; confere apenas o tamanho, não o
 * conteúdo, e nunca registra o valor em log.
 *
 * @param valor Candidato a identificador de 11 caracteres.
 * @returns `true` se for string com exatamente 11 caracteres; `false` nos
 * demais tamanhos e para qualquer entrada que não seja string.
 * @throws Não lança erros.
 */
export function tamanhoValido(valor: string): boolean {
  if (typeof valor !== 'string') {
    return false;
  }
  return valor.length === TAMANHO_IDENTIFICADOR;
}
