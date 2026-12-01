import { describe, expect, it } from 'vitest';
import { somenteDigitos, tamanhoValido } from '../../src/digitos.js';

// @trace RF-002 ERR-002 CA-003
describe('somenteDigitos', () => {
  it('RF-002 aceita identificador sintético de 11 dígitos ASCII', () => {
    expect(somenteDigitos('12345678901')).toBe(true);
  });

  it('RF-002 aceita cada dígito ASCII de 0 a 9', () => {
    expect(somenteDigitos('0123456789')).toBe(true);
    expect(somenteDigitos('0')).toBe(true);
    expect(somenteDigitos('9')).toBe(true);
  });

  it('ERR-002 recusa letra, ponto, traço, espaço, sinal e controle', () => {
    expect(somenteDigitos('1234a678901')).toBe(false);
    expect(somenteDigitos('1234567890a')).toBe(false);
    expect(somenteDigitos('123.456.789-01')).toBe(false);
    expect(somenteDigitos(' 12345678901')).toBe(false);
    expect(somenteDigitos('12345678901 ')).toBe(false);
    expect(somenteDigitos('1234567890\n')).toBe(false);
    expect(somenteDigitos('1234567890\t')).toBe(false);
    expect(somenteDigitos('+1234567890')).toBe(false);
  });

  it('ERR-002 recusa string vazia (ausência de dados)', () => {
    expect(somenteDigitos('')).toBe(false);
  });

  it('ERR-002 recusa dígitos Unicode não ASCII', () => {
    expect(somenteDigitos('١٢٣٤٥٦٧٨٩٠١')).toBe(false);
    expect(somenteDigitos('１２３４５６７８９０１')).toBe(false);
    expect(somenteDigitos('1234567890١')).toBe(false);
  });

  it('RF-002 devolve false para entrada que não é string, sem lançar', () => {
    expect(somenteDigitos(42 as unknown as string)).toBe(false);
    expect(somenteDigitos(null as unknown as string)).toBe(false);
    expect(somenteDigitos(undefined as unknown as string)).toBe(false);
    expect(somenteDigitos({ toString: () => '12345678901' } as unknown as string)).toBe(false);
  });
});

describe('tamanhoValido', () => {
  it('CA-003 aceita exatamente 11 caracteres', () => {
    expect(tamanhoValido('12345678901')).toBe(true);
  });

  it('CA-003 recusa 10 caracteres (um abaixo) e 12 (um acima)', () => {
    expect(tamanhoValido('1234567890')).toBe(false);
    expect(tamanhoValido('123456789012')).toBe(false);
  });

  it('CA-003 recusa string vazia e tamanho muito grande', () => {
    expect(tamanhoValido('')).toBe(false);
    expect(tamanhoValido('1')).toBe(false);
    expect(tamanhoValido('1'.repeat(100000))).toBe(false);
  });

  it('RF-002 confere só o tamanho, não o conteúdo', () => {
    expect(tamanhoValido('1234a678901')).toBe(true);
    expect(tamanhoValido('abcdefghijk')).toBe(true);
  });

  it('RF-002 devolve false para entrada que não é string, sem lançar', () => {
    expect(tamanhoValido(12345678901 as unknown as string)).toBe(false);
    expect(tamanhoValido(null as unknown as string)).toBe(false);
    expect(tamanhoValido(undefined as unknown as string)).toBe(false);
  });
});
