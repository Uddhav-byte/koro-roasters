import { COFFEE_PRODUCTS } from './coffees';
import { HARDWARE_PRODUCTS } from './hardware';
import { CERAMIC_AND_BUNDLE_PRODUCTS } from './ceramicsAndBundles';
import type { Product } from '@/types/product';

export const PRODUCTS: Product[] = [
  ...COFFEE_PRODUCTS,
  ...HARDWARE_PRODUCTS,
  ...CERAMIC_AND_BUNDLE_PRODUCTS,
];

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const getProductById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const getPairingsForProduct = (product: Product): Product[] =>
  product.pairWithIds
    .map((id) => getProductById(id))
    .filter((item): item is Product => Boolean(item));
