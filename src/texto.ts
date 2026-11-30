// Utilitário sintético do piloto: normaliza um nome para exibição.
export function normalizarNome(nome: string): string {
  if (typeof nome !== 'string') {
    throw new TypeError('nome deve ser texto');
  }
  return nome.trim().replace(/\s+/g, ' ');
}
