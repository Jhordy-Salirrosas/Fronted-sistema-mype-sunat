import { describe, it, expect } from 'vitest';
import { calculateCustomsTaxes, calculateItemProrating } from '@/modules/customs/lib/customsCalculations';
import { localExpenseSchema } from '@/modules/customs/validators/localExpenseSchema';
import { paySettlementSchema } from '@/modules/customs/validators/paySettlementSchema';

describe('Customs (Importaciones) — Integración Frontend Cálculos + Validadores', () => {
  it('integra cálculo tributario DAM con prorrateo por serie y validación de gasto local NIC 2', () => {
    const taxes = calculateCustomsTaxes({
      fob_value_usd: 10000,
      freight_value_usd: 800,
      insurance_value_usd: 150,
      exchange_rate: 3.75,
      ad_valorem_rate: 6,
      perception_rate: 3.5,
    });

    expect(taxes.cif_value_usd).toBe(10950);
    expect(taxes.cif_value_pen).toBeGreaterThan(0);

    const series = calculateItemProrating(
      [
        { item_order: 1, hs_code: '8471300000', commercial_description: 'Item A', quantity: 10, fob_unit_usd: 600 },
        { item_order: 2, hs_code: '8471300000', commercial_description: 'Item B', quantity: 20, fob_unit_usd: 200 },
      ],
      10000,
      taxes.cif_value_pen,
      taxes.ad_valorem_amount_pen,
    );

    expect(series).toHaveLength(2);
    expect((series[0].allocated_cif_pen ?? 0) + (series[1].allocated_cif_pen ?? 0)).toBeCloseTo(taxes.cif_value_pen, 1);

    const expenseValidation = localExpenseSchema.safeParse({
      shipment_id: '12f86fae-81be-47db-aac1-6e7498022aae',
      supplier_ruc: '20100070970',
      supplier_name: 'Agencia Aduanera SAC',
      expense_concept: 'AGENCIAMIENTO',
      invoice_serial_number: 'F001-00012345',
      issue_date: '2026-12-05',
      net_amount_pen: 1000,
      igv_amount_pen: 180,
      total_amount_pen: 1180,
      proration_method: 'VALOR_FOB',
      is_capitalizable: true,
    });

    expect(expenseValidation.success).toBe(true);
  });

  it('valida datos de pago de liquidación aduanera (CDA)', () => {
    const res = paySettlementSchema.safeParse({
      bank_code: '002',
      bank_operation_number: 'OP-998877',
      paid_at: '2026-12-05T10:00:00',
    });
    expect(res.success).toBe(true);
  });
});
