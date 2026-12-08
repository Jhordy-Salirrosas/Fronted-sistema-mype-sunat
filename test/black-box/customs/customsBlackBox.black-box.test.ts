import { describe, it, expect } from 'vitest';
import { shipmentSchema } from '@/modules/customs/validators/shipmentSchema';
import { localExpenseSchema } from '@/modules/customs/validators/localExpenseSchema';

describe('Caja Negra Frontend — Importaciones (Partición de Equivalencia y Valores Límite)', () => {
  const validShipment = {
    shipment_number: 'EXP-2026-00042',
    supplier_id: '12f86fae-81be-47db-aac1-6e7498022aae',
    incoterm: 'FOB' as const,
    currency_code: 'USD',
    transport_mode: 'MARITIMO' as const,
    origin_country_code: 'CN',
    destination_customs: '118',
  };

  it('Partición de equivalencia en expediente: acepta formato EXP-AAAA-NNNNN y rechaza formatos o incoterms inválidos', () => {
    expect(shipmentSchema.safeParse(validShipment).success).toBe(true);
    expect(shipmentSchema.safeParse({ ...validShipment, shipment_number: 'EXP-2026-01' }).success).toBe(false);
    expect(shipmentSchema.safeParse({ ...validShipment, incoterm: 'XYZ' }).success).toBe(false);
    expect(shipmentSchema.safeParse({ ...validShipment, destination_customs: '11' }).success).toBe(false);
  });

  it('Valores límite y partición en comprobantes locales NIC 2: RUC, serie y cuadre Neto + IGV = Total', () => {
    const validExpense = {
      shipment_id: '12f86fae-81be-47db-aac1-6e7498022aae',
      supplier_ruc: '20100070970',
      supplier_name: 'Agencia Marítima SAC',
      expense_concept: 'ALMACENAJE',
      invoice_serial_number: 'F001-000123',
      issue_date: '2026-12-05',
      net_amount_pen: 100,
      igv_amount_pen: 18,
      total_amount_pen: 118,
      proration_method: 'VALOR_FOB' as const,
      is_capitalizable: true,
    };

    expect(localExpenseSchema.safeParse(validExpense).success).toBe(true);
    // RUC con dígito verificador adulterado
    expect(localExpenseSchema.safeParse({ ...validExpense, supplier_ruc: '20100070971' }).success).toBe(false);
    // Base imponible = 0 (límite inválido)
    expect(localExpenseSchema.safeParse({ ...validExpense, net_amount_pen: 0, total_amount_pen: 18 }).success).toBe(false);
    // Total descuadrado
    expect(localExpenseSchema.safeParse({ ...validExpense, total_amount_pen: 120 }).success).toBe(false);
  });
});
