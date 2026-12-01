import { describe, expect, it } from 'vitest';
import { mascarar } from '../../src/mascara.js';

// @trace RF-002 CA-002 CA-003 ERR-002
describe('mascarar', () => {
  it('CA-002 mascara "12345678901" como "*********01"', () => {
    expect(mascarar('12345678901')).toBe('*********01');
  });

  it('CA-002 mantém só os 2 últimos dígitos e oculta os 9 primeiros', () => {
    const saida = mascarar('98765432100');
    expect(saida).toBe('*********00');
    expect(saida).toHaveLength(11);
    expect(saida.slice(0, 9)).toBe('*********');
    expect(saida).not.toContain('987654321');
  });

  it('CA-002 preserva os 2 últimos quaisquer que sejam', () => {
    expect(mascarar('00000000000')).toBe('*********00');
    expect(mascarar('11111111123')).toBe('*********23');
    expect(mascarar('99999999999')).toBe('*********99');
  });

  it('CA-002 é pura: repetir ou intercalar chamadas devolve sempre o mesmo resultado', () => {
    expect(mascarar('12345678901')).toBe('*********01');
    expect(mascarar('12345678901')).toBe('*********01');
    expect(mascarar('98765432100')).toBe('*********00');
    expect(mascarar('12345678901')).toBe('*********01');
  });

  it('CA-003 recusa valor com 10 dígitos (um abaixo do mínimo)', () => {
    expect(() => mascarar('1234567890')).toThrow();
  });

  it('CA-003 recusa valor com 12 dígitos (um acima do máximo)', () => {
    expect(() => mascarar('123456789012')).toThrow();
  });

  it('CA-003 recusa string vazia e valor de 1 dígito', () => {
    expect(() => mascarar('')).toThrow();
    expect(() => mascarar('1')).toThrow();
  });

  it('CA-003 recusa string muito longa (AME-003)', () => {
    expect(() => mascarar('1'.repeat(100000))).toThrow();
  });

  it('ERR-002 recusa valor com letra no meio dos dígitos', () => {
    expect(() => mascarar('1234a678901')).toThrow();
  });

  it('ERR-002 recusa formatação com pontos e traço (fora do escopo)', () => {
    expect(() => mascarar('123.456.789-01')).toThrow();
  });

  it('ERR-002 recusa espaços, sinal e caracteres de controle', () => {
    expect(() => mascarar(' 12345678901')).toThrow();
    expect(() => mascarar('12345678901 ')).toThrow();
    expect(() => mascarar('1234567890\n')).toThrow();
    expect(() => mascarar('1234567890\t')).toThrow();
    expect(() => mascarar('+1234567890')).toThrow();
  });

  it('ERR-002 recusa dígitos Unicode não ASCII', () => {
    expect(() => mascarar('١٢٣٤٥٦٧٨٩٠١')).toThrow();
    expect(() => mascarar('１２３４５６７８９０１')).toThrow();
  });

  it('ERR-002 CA-003 recusa valor com tamanho errado e não dígito ao mesmo tempo (qualquer erro serve)', () => {
    expect(() => mascarar('1234a67890')).toThrow();
    expect(() => mascarar('1234a6789012')).toThrow();
  });

  it('RF-002 recusa valor que não é texto com TypeError, sem coerção (AME-002)', () => {
    expect(() => mascarar(42 as unknown as string)).toThrow(TypeError);
    expect(() => mascarar(null as unknown as string)).toThrow(TypeError);
    expect(() => mascarar(undefined as unknown as string)).toThrow(TypeError);
    expect(() => mascarar(['12345678901'] as unknown as string)).toThrow(TypeError);
    expect(() => mascarar({ toString: () => '12345678901' } as unknown as string)).toThrow(TypeError);
  });
});
