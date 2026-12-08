import { describe, it, expect } from 'vitest';
import { productSchema } from '@/modules/inventory/validators/productSchema';
import { manualMovementSchema } from '@/modules/inventory/validators/manualMovementSchema';

describe('Caja Negra Frontend — Inventario (Valores Límite y Partición de Equivalencia)', () => {
  it('Valores límite en catálogo de productos: SKU, descripción, stock mínimo y código de barras', () => {
    expect(
      productSchema.safeParse({
        sku: 'AB',
        description: 'Producto Válido',
        min_stock_alert: 0,
        barcode: '7751234567890',
      }).success,
    ).toBe(true);

    // SKU demasiado corto (1 carácter)
    expect(productSchema.safeParse({ sku: 'A', description: 'Producto Válido' }).success).toBe(false);
    // Stock mínimo negativo (-1)
    expect(productSchema.safeParse({ sku: 'AB', description: 'Producto Válido', min_stock_alert: -1 }).success).toBe(false);
    // Barcode de longitud inválida
    expect(productSchema.safeParse({ sku: 'AB', description: 'Producto Válido', barcode: '123' }).success).toBe(false);
  });

  it('Partición de equivalencia en movimiento manual: dirección y cantidad límite', () => {
    expect(
      manualMovementSchema.safeParse({
        sku: 'LAP-01',
        direction: 'ENTRADA',
        operation_type_code: '02',
        quantity: 0.01,
        unit_cost: 0,
      }).success,
    ).toBe(true);

    expect(
      manualMovementSchema.safeParse({
        sku: 'LAP-01',
        direction: 'ENTRADA',
        operation_type_code: '02',
        quantity: 0,
        unit_cost: 10,
      }).success,
    ).toBe(false);

    expect(
      manualMovementSchema.safeParse({
        sku: 'LAP-01',
        direction: 'OTRO',
        operation_type_code: '02',
        quantity: 5,
      }).success,
    ).toBe(false);
  });
});
