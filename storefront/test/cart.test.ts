import { describe, expect, it } from 'vitest';
import { addToCart, setQuantity, summarizeCart } from '../src/cart';
import { getMarket } from '../src/markets';
import { initialCart, product } from '../src/shopify';

const us = getMarket('us');
const ca = getMarket('ca');
const jp = getMarket('jp');

describe('summarizeCart', () => {
  it('totals lines, discount and shipping exactly', () => {
    const { subtotal, discount, shipping, total } = summarizeCart(
      initialCart,
      product,
      us
    );
    expect(subtotal.amount).toBe('152.00');
    expect(discount.amount).toBe('15.20');
    expect(shipping.amount).toBe('8.00');
    expect(total.amount).toBe('144.80');
  });

  it('ships free once the discounted subtotal reaches the threshold', () => {
    const items = addToCart(initialCart, 41001);
    expect(summarizeCart(items, product, us).shipping.isZero()).toBe(true);
  });

  it('splits the total into uneven installments that add back exactly', () => {
    const { total, installments } = summarizeCart(initialCart, product, ca);
    expect(total.amount).toBe('196.50');
    expect(installments.map((m) => m.amount)).toEqual([
      '49.13',
      '49.13',
      '49.12',
      '49.12',
    ]);
    expect(installments.reduce((a, b) => a.add(b)).equals(total)).toBe(true);
  });

  it('uses whole yen for JPY', () => {
    const { discount, total } = summarizeCart(initialCart, product, jp);
    expect(discount.amount).toBe('2280');
    expect(total.format()).toBe('￥21,620');
  });
});

describe('cart updates', () => {
  it('adds new lines and increments existing ones', () => {
    expect(addToCart([], 41002)).toEqual([{ variant_id: 41002, quantity: 1 }]);
    expect(addToCart(initialCart, 41001)[0]).toEqual({
      variant_id: 41001,
      quantity: 2,
    });
  });

  it('removes a line when its quantity reaches zero', () => {
    expect(setQuantity(initialCart, 41001, 0)).toEqual([
      { variant_id: 41002, quantity: 2 },
    ]);
  });
});
