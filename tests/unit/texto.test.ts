import { describe, expect, it } from 'vitest';
import { normalizarNome } from '../../src/texto.js';

// @trace RF-001 CA-001
describe('normalizarNome', () => {
  it('CA-001 remove espaços repetidos e das pontas', () => {
    expect(normalizarNome('  Ana   Maria ')).toBe('Ana Maria');
  });
  it('ERR-001 recusa valor que não é texto', () => {
    expect(() => normalizarNome(42 as unknown as string)).toThrow(new TypeError('nome deve ser texto'));
  });
});

describe('normalizarNome, casos de borda', () => {
  it('CA-001 mantém nome já normalizado e troca tabulação por espaço', () => {
    expect(normalizarNome('Ana')).toBe('Ana');
    expect(normalizarNome('Ana\tMaria')).toBe('Ana Maria');
  });
});
