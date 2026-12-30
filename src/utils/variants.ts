import type {
  Product,
  ResolvedVariant,
  SelectedVariant,
  StockStatus,
} from '@/types/product';
import { slugifyCode } from './format';

const STOCK_PRIORITY: Record<StockStatus, number> = {
  'sold-out': 0,
  'low-stock': 1,
  'in-stock': 2,
};

export const getDefaultSelection = (product: Product): SelectedVariant => ({
  colorId: product.defaultColorId,
  sizeId: product.defaultSizeId,
  weightId: product.defaultWeightId,
});

export const resolveStockStatus = (statuses: StockStatus[]): StockStatus =>
  statuses.reduce<StockStatus>(
    (lowest, next) => (STOCK_PRIORITY[next] < STOCK_PRIORITY[lowest] ? next : lowest),
    'in-stock',
  );

export const buildVariantSku = (
  product: Product,
  colorId: string,
  sizeId: string,
  weightId: string,
): string => {
  const colorCode = slugifyCode(colorId, 2);
  const sizeCode = slugifyCode(sizeId, 2);
  const weightCode = weightId.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  return `${product.skuPrefix}-${weightCode}-${colorCode}-${sizeCode}`;
};

export const resolveVariant = (
  product: Product,
  selection: SelectedVariant,
): ResolvedVariant => {
  const color =
    product.colors.find((c) => c.id === selection.colorId) ?? product.colors[0];
  const size =
    product.sizes.find((s) => s.id === selection.sizeId) ?? product.sizes[0];
  const weight =
    product.weights.find((w) => w.id === selection.weightId) ?? product.weights[0];

  const unitPrice = Math.max(
    1,
    Number((product.basePrice + color.priceDelta + size.priceDelta + weight.priceDelta).toFixed(2)),
  );

  let compareAtPrice: number | undefined;
  if (weight.compareAtDelta !== undefined || product.compareAtBasePrice !== undefined) {
    const baseCompare = product.compareAtBasePrice ?? product.basePrice;
    const candidate = Number(
      (baseCompare + color.priceDelta + size.priceDelta + (weight.compareAtDelta ?? weight.priceDelta)).toFixed(2),
    );
    if (candidate > unitPrice) {
      compareAtPrice = candidate;
    }
  }

  const pricePer100g =
    product.category === 'single-origin' || product.category === 'bundles'
      ? Number(((unitPrice / Math.max(weight.grams, 1)) * 100).toFixed(2))
      : undefined;

  const stock = resolveStockStatus([color.stock, size.stock, weight.stock]);

  return {
    sku: buildVariantSku(product, color.id, size.id, weight.id),
    color,
    size,
    weight,
    unitPrice,
    compareAtPrice,
    pricePer100g,
    stock,
    stockCount: stock === 'low-stock' ? (color.stockCount ?? 3) : undefined,
  };
};

export const getStartingPrice = (product: Product): number => {
  const minColor = Math.min(...product.colors.map((c) => c.priceDelta));
  const minSize = Math.min(...product.sizes.map((s) => s.priceDelta));
  const minWeight = Math.min(...product.weights.map((w) => w.priceDelta));
  return Math.max(1, product.basePrice + minColor + minSize + minWeight);
};

export const buildCartItemKey = (
  productId: string,
  colorId: string,
  sizeId: string,
  weightId: string,
  purchaseType: string,
  cadence?: string,
): string =>
  [productId, colorId, sizeId, weightId, purchaseType, cadence ?? 'none'].join('::');
