import { describe, expect, it } from 'vitest';
import { rangoPeriodo, tramosPeriodo, variacion } from '@domain/usecases/periodos.js';

/* Periodos del dashboard. Casos CP-FE-13 a CP-FE-15 del plan de pruebas (docs/pruebas/). */
describe('periodos del dashboard', () => {
  it('CP-FE-13 rango del periodo actual y del anterior', () => {
    expect(rangoPeriodo('Hoy', '2026-12-01')).toEqual({ desde: '2026-12-01', hasta: '2026-12-01' });
    expect(rangoPeriodo('Hoy', '2026-12-01', 1)).toEqual({ desde: '2026-11-30', hasta: '2026-11-30' });
    expect(rangoPeriodo('Semana', '2026-12-01')).toEqual({ desde: '2026-11-25', hasta: '2026-12-01' });
    expect(rangoPeriodo('Mes', '2026-12-15')).toEqual({ desde: '2026-12-01', hasta: '2026-12-15' });
    expect(rangoPeriodo('Mes', '2026-12-15', 1)).toEqual({ desde: '2026-11-01', hasta: '2026-11-15' });
    expect(rangoPeriodo('Año', '2026-03-10')).toEqual({ desde: '2026-01-01', hasta: '2026-03-10' });
  });

  it('CP-FE-14 tramos del gráfico: 7 días, semanas del mes y meses del año', () => {
    const semana = tramosPeriodo('Semana', '2026-12-01');
    expect(semana).toHaveLength(7);
    expect(semana.at(-1)).toMatchObject({ desde: '2026-12-01', hasta: '2026-12-01' });
    expect(tramosPeriodo('Mes', '2026-12-15').map((t) => t.l)).toEqual(['S1', 'S2', 'S3']);
    expect(tramosPeriodo('Mes', '2026-12-15').at(-1)).toMatchObject({ desde: '2026-12-15', hasta: '2026-12-15' });
    const anio = tramosPeriodo('Año', '2026-03-10');
    expect(anio.map((t) => t.l)).toEqual(['Ene', 'Feb', 'Mar']);
    expect(anio[1]).toMatchObject({ desde: '2026-02-01', hasta: '2026-02-28' });
  });

  it('CP-FE-15 variación porcentual contra el periodo anterior', () => {
    expect(variacion(150, 100)).toBe(50);
    expect(variacion(50, 100)).toBe(-50);
    expect(variacion(0, 0)).toBe(0);
    expect(variacion(10, 0)).toBe(100);
  });
});
