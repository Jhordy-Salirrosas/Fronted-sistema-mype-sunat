import { describe, it, expect } from 'vitest';
import { pleEvaluationSchema, pleExportSchema } from '@/modules/inventory/validators/pleExportSchema';

describe('Caja Negra Frontend — Kardex y PLE (Valores Límite y Partición de Equivalencia)', () => {
  it('Valores límite en evaluación de obligatoriedad PLE Art. 35 LIR', () => {
    expect(
      pleEvaluationSchema.safeParse({
        fiscal_year: 2026,
        annual_revenue_uit: 0,
        tax_regime: 'MYPE_TRIBUTARIO',
      }).success,
    ).toBe(true);

    expect(
      pleEvaluationSchema.safeParse({
        fiscal_year: 2026,
        annual_revenue_uit: -0.01,
        tax_regime: 'MYPE_TRIBUTARIO',
      }).success,
    ).toBe(false);
  });

  it('Partición de equivalencia en tipo de libro electrónico PLE (12.1, 13.1 vs inválido)', () => {
    expect(pleExportSchema.safeParse({ fiscal_year: 2026, book_type: '12.1' }).success).toBe(true);
    expect(pleExportSchema.safeParse({ fiscal_year: 2026, book_type: '13.1' }).success).toBe(true);
    expect(pleExportSchema.safeParse({ fiscal_year: 2026, book_type: '14.1' }).success).toBe(false);
  });
});
