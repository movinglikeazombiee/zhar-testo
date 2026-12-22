import { pizzaSizes, productsById } from '../data/menu';
import type { Dictionary } from '../i18n/en';
import type { CartItem, CartLine, PizzaSize, Product } from '../types';

export const FREE_DELIVERY_FROM = 600;
export const DELIVERY_PRICE = 80;
export const MAX_QUANTITY = 30;

export const getSize = (id: PizzaSize['id']) => pizzaSizes.find((size) => size.id === id);

export function productPrice(product: Product, sizeId?: PizzaSize['id']) {
  const size = sizeId ? getSize(sizeId) : undefined;
  return size ? Math.round(product.price * size.priceFactor) : product.price;
}

export function productWeight(product: Product, sizeId?: PizzaSize['id']) {
  const size = sizeId ? getSize(sizeId) : undefined;
  return size ? Math.round((product.weight * size.weightFactor) / 10) * 10 : product.weight;
}

export const itemKey = (item: Pick<CartItem, 'productId' | 'size'>) => `${item.productId}:${item.size ?? ''}`;

export function toCartLine(item: CartItem, t: Dictionary): CartLine | null {
  const product = productsById.get(item.productId);
  if (!product) return null;
  return {
    key: itemKey(item),
    name: t.products[product.id].name,
    details: [item.size && t.sizes[item.size], t.weight(productWeight(product, item.size))].filter(Boolean).join(', '),
    image: product.image,
    unitPrice: t.convert(productPrice(product, item.size)),
    quantity: item.quantity,
  };
}

/** Guards against broken or outdated data in localStorage. */
export function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Partial<Record<string, unknown>>;
  const quantity = item.quantity;
  if (!Number.isInteger(quantity) || (quantity as number) < 1 || (quantity as number) > MAX_QUANTITY) return false;

  const product = typeof item.productId === 'string' ? productsById.get(item.productId) : undefined;
  if (!product) return false;
  return product.category === 'pizza' ? pizzaSizes.some((size) => size.id === item.size) : item.size === undefined;
}
