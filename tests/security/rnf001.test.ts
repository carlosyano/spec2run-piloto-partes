import { afterEach, describe, expect, it, vi } from 'vitest';
import { mascarar } from '../../src/mascara.js';
import { somenteDigitos, tamanhoValido } from '../../src/digitos.js';

// @trace RNF-001 AME-001
function erroDe(fn: () => unknown): Error {
  try {
    fn();
  } catch (erro) {
    return erro as Error;
  }
  throw new Error('esperava que a função lançasse erro');
}

function espionarSaidas() {
  return [
    vi.spyOn(console, 'log'),
    vi.spyOn(console, 'error'),
    vi.spyOn(console, 'warn'),
    vi.spyOn(console, 'info'),
    vi.spyOn(console, 'debug'),
    vi.spyOn(console, 'trace'),
    vi.spyOn(process.stdout, 'write'),
    vi.spyOn(process.stderr, 'write'),
  ];
}

describe('RNF-001 segurança: nenhuma função registra o valor em log', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('RNF-001 mascarar não chama console, stdout nem stderr no caminho feliz', () => {
    const espias = espionarSaidas();
    expect(mascarar('12345678901')).toBe('*********01');
    for (const espia of espias) {
      expect(espia).not.toHaveBeenCalled();
    }
  });

  it('RNF-001 mascarar não chama console, stdout nem stderr nos caminhos de erro', () => {
    const espias = espionarSaidas();
    expect(() => mascarar('1234a678901')).toThrow();
    expect(() => mascarar('1234567890')).toThrow();
    expect(() => mascarar(42 as unknown as string)).toThrow(TypeError);
    for (const espia of espias) {
      expect(espia).not.toHaveBeenCalled();
    }
  });

  it('RNF-001 somenteDigitos e tamanhoValido não chamam console, stdout nem stderr', () => {
    const espias = espionarSaidas();
    expect(somenteDigitos('12345678901')).toBe(true);
    expect(somenteDigitos('1234a678901')).toBe(false);
    expect(somenteDigitos(42 as unknown as string)).toBe(false);
    expect(tamanhoValido('12345678901')).toBe(true);
    expect(tamanhoValido('1234567890')).toBe(false);
    expect(tamanhoValido(null as unknown as string)).toBe(false);
    for (const espia of espias) {
      expect(espia).not.toHaveBeenCalled();
    }
  });

  it('RNF-001 mensagem de erro de validação não contém o valor recebido nem fica vazia', () => {
    const casos = ['1234a678901', '123.456.789-01', '1234567890', '123456789012', '1234a67890'];
    for (const valor of casos) {
      const erro = erroDe(() => mascarar(valor));
      expect(erro).toBeInstanceOf(Error);
      expect(erro.message).not.toContain(valor);
      expect(erro.message).not.toBe('');
    }
  });

  it('RNF-001 mensagem de TypeError não contém o valor recebido nem fica vazia', () => {
    const erro = erroDe(() => mascarar(42 as unknown as string));
    expect(erro).toBeInstanceOf(TypeError);
    expect(erro.message).not.toContain('42');
    expect(erro.message).not.toBe('');
  });

  it('RNF-001 erro da string vazia tem mensagem útil sem dado pessoal', () => {
    const erro = erroDe(() => mascarar(''));
    expect(erro).toBeInstanceOf(Error);
    expect(erro.message).not.toBe('');
  });
});
