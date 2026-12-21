import type { Money } from '@bloombug/money';
import type { Market } from './markets';
import { priceIn, type CartItem, type Product, type Variant } from './shopify';

export const DISCOUNT_CODE = 'WELCOME10';
// A string keeps the rate exact.
const DISCOUNT_RATE = '0.1';

export interface CartLine {
  variant: Variant;
  quantity: number;
  unitPrice: Money;
  linePrice: Money;
}

export interface CartSummary {
  lines: CartLine[];
  subtotal: Money;
  discount: Money;
  shipping: Money;
  total: Money;
  installments: Money[];
}

export function summarizeCart(
  items: CartItem[],
  product: Product,
  market: Market
): CartSummary {
  const { mint, shipping: rates } = market;
  const lines = items.map((item) => toCartLine(item, product, market));
  const subtotal = mint.sum(lines.map((line) => line.linePrice));
  // round() is required: split() needs whole minor units.
  const discount = subtotal.multiply(DISCOUNT_RATE).round();
  const discounted = subtotal.subtract(discount);
  const shipping = discounted.gte(mint.fromMinor(rates.freeOver))
    ? mint.zero()
    : mint.fromMinor(rates.rate);
  const total = discounted.add(shipping);

  return {
    lines,
    subtotal,
    discount,
    shipping,
    total,
    installments: total.split(4),
  };
}

function toCartLine(
  { variant_id, quantity }: CartItem,
  product: Product,
  { mint, currency }: Market
): CartLine {
  const variant = product.variants.find((v) => v.id === variant_id);
  if (!variant) throw new Error(`Unknown variant ${variant_id}`);
  const unitPrice = mint.fromMinor(priceIn(variant.price, currency.isoCode));
  return {
    variant,
    quantity,
    unitPrice,
    linePrice: unitPrice.multiply(quantity),
  };
}

export function addToCart(items: CartItem[], variantId: number): CartItem[] {
  const existing = items.find((item) => item.variant_id === variantId);
  if (!existing) return [...items, { variant_id: variantId, quantity: 1 }];
  return setQuantity(items, variantId, existing.quantity + 1);
}

export function setQuantity(
  items: CartItem[],
  variantId: number,
  quantity: number
): CartItem[] {
  if (quantity <= 0)
    return items.filter((item) => item.variant_id !== variantId);
  return items.map((item) =>
    item.variant_id === variantId ? { ...item, quantity } : item
  );
}
