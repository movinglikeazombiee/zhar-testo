import { useCallback, useMemo } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { roundMoney } from '../i18n/money';
import type { CartItem, CartLine } from '../types';
import { DELIVERY_PRICE, FREE_DELIVERY_FROM, isCartItem, itemKey, MAX_QUANTITY, toCartLine } from '../utils/cart';
import { useStoredState } from './useStoredState';

export type NewCartItem = Omit<CartItem, 'quantity'>;

const parseCart = (stored: unknown) => (Array.isArray(stored) ? stored.filter(isCartItem) : []);

export function useCart() {
  const { t } = useI18n();
  const [items, setItems] = useStoredState<CartItem[]>('zhar-testo:cart', parseCart);

  /** Returns false when the line is already at the quantity limit. */
  const add = useCallback(
    (newItem: NewCartItem) => {
      const item: CartItem = { ...newItem, quantity: 1 };
      const key = itemKey(item);
      if (items.some((existing) => itemKey(existing) === key && existing.quantity >= MAX_QUANTITY)) return false;
      setItems((current) =>
        current.some((existing) => itemKey(existing) === key)
          ? current.map((existing) =>
              itemKey(existing) === key
                ? { ...existing, quantity: Math.min(existing.quantity + 1, MAX_QUANTITY) }
                : existing,
            )
          : [...current, item],
      );
      return true;
    },
    [items, setItems],
  );

  /** A quantity of zero removes the line. */
  const setQuantity = useCallback(
    (key: string, quantity: number) => {
      setItems((current) =>
        current.flatMap((item) => {
          if (itemKey(item) !== key) return [item];
          return quantity > 0 ? [{ ...item, quantity: Math.min(quantity, MAX_QUANTITY) }] : [];
        }),
      );
    },
    [setItems],
  );

  const clear = useCallback(() => setItems([]), [setItems]);

  const lines = useMemo(
    () => items.map((item) => toCartLine(item, t)).filter((line): line is CartLine => line !== null),
    [items, t],
  );

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  // All amounts below are in the currency of the chosen language.
  const subtotal = roundMoney(lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0));
  const freeFrom = t.convert(FREE_DELIVERY_FROM);
  const delivery = subtotal >= freeFrom || subtotal === 0 ? 0 : t.convert(DELIVERY_PRICE);
  const total = roundMoney(subtotal + delivery);

  return { lines, count, subtotal, freeFrom, delivery, total, add, setQuantity, clear };
}

export type Cart = ReturnType<typeof useCart>;
