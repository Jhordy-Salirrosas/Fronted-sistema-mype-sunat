import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { KardexTabs } from '@/modules/inventory/components/KardexTabs';
import { pleEvaluationSchema, pleExportSchema } from '@/modules/inventory/validators/pleExportSchema';

describe('Kardex y PLE — Integración Frontend Navegación + Validadores PLE', () => {
  it('renderiza las pestañas oficiales de Kardex y valida flujo de evaluación y exportación PLE 13.1', () => {
    render(
      <MemoryRouter initialEntries={['/inventory/kardex']}>
        <KardexTabs />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Kardex/i)).toBeTruthy();

    const evalRes = pleEvaluationSchema.safeParse({
      fiscal_year: 2026,
      annual_revenue_uit: 1800,
      tax_regime: 'GENERAL',
    });
    expect(evalRes.success).toBe(true);

    const exportRes = pleExportSchema.safeParse({
      fiscal_year: 2026,
      book_type: '13.1',
    });
    expect(exportRes.success).toBe(true);
  });
});
