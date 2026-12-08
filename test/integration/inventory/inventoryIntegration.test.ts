import { describe, it, expect } from 'vitest';
import { productSchema } from '@/modules/inventory/validators/productSchema';
import { manualMovementSchema } from '@/modules/inventory/validators/manualMovementSchema';
import { formatearReferenciaDocumento, numeroDocumentoSinSerie } from '@/modules/inventory/lib/documentReference';

describe('Inventory (Inventario) — Integración Frontend Producto + Movimiento + Referencias', () => {
  it('valida creación de producto nacional/importado y movimiento de ingreso asociado sin duplicar serie', () => {
    const prod = productSchema.safeParse({
      sku: 'LAP-INT-01',
      description: 'Laptop Corporativa 16GB',
      barcode: '7751234567890',
      min_stock_alert: 5,
    });
    expect(prod.success).toBe(true);

    const mov = manualMovementSchema.safeParse({
      sku: 'LAP-INT-01',
      direction: 'ENTRADA',
      operation_type_code: '02',
      quantity: 10,
      unit_cost: 2450.5,
      warehouse_code: 'ALM-01',
    });
    expect(mov.success).toBe(true);

    expect(formatearReferenciaDocumento('F001', 'F001-000123')).toBe('F001-000123');
    expect(numeroDocumentoSinSerie('F001', 'F001-000123')).toBe('000123');
  });
});
