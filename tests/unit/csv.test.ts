import { describe, expect, it } from 'vitest';
import { parseRatesCsv, toRatesCsv } from '../../src/shared/csv.ts';

describe('csv rates helpers', () => {
  it('exporta y reimporta filas escapando comillas, comas y saltos de línea', () => {
    const csv = toRatesCsv([
      {
        id: '1',
        source: 'BCV, "oficial"',
        rate: 48.5,
        rate_date: '2026-12-21',
        updated_at: '2026-12-21T12:00:00Z',
      },
    ]);

    const parsed = parseRatesCsv(csv);
    expect(parsed.errors).toEqual([]);
    expect(parsed.rows).toEqual([
      {
        id: '1',
        source: 'BCV, "oficial"',
        rate: 48.5,
        rate_date: '2026-12-21',
        updated_at: '2026-12-21T12:00:00Z',
      },
    ]);
  });

  it('ignora líneas vacías y reporta filas con tasa inválida o fuente faltante', () => {
    const input = [
      'source,rate',
      '',
      'BCV,49.1',
      ',50',
      'Paralelo,-2',
      'Paralelo,abc',
    ].join('\n');

    const parsed = parseRatesCsv(input);
    expect(parsed.rows).toEqual([{ source: 'BCV', rate: 49.1 }]);
    expect(parsed.errors).toHaveLength(3);
  });

  it('reporta error si faltan columnas requeridas', () => {
    const parsed = parseRatesCsv('id,rate_date\n1,2026-12-21');
    expect(parsed.rows).toEqual([]);
    expect(parsed.errors).toHaveLength(1);
  });
});
