import { safe } from '@bloombug/liquidlite';
import cartJson from './fixtures/cart.json';
import productJson from './fixtures/product.json';

/** Integer minor units (cents, or yen for JPY) keyed by ISO currency code. */
export type PriceList = Record<string, number>;

export interface Variant {
  id: number;
  title: string;
  available: boolean;
  price: PriceList;
  compare_at_price: PriceList | null;
}

export interface Product {
  id: number;
  handle: string;
  title: string;
  vendor: string;
  body_html: string;
  tags: string[];
  variants: Variant[];
}

export interface CartItem {
  variant_id: number;
  quantity: number;
}

export const product: Product = productJson;
export const initialCart: CartItem[] = cartJson.items;

export function priceIn(prices: PriceList, currency: string): number {
  const cents = prices[currency];
  if (cents === undefined) throw new Error(`No ${currency} price in fixture`);
  return cents;
}

/** Shapes a product like Shopify's Liquid `product` object, priced in one market's currency. */
export function toLiquidProduct(fixture: Product, currency: string) {
  const variants = fixture.variants.map((variant) => ({
    id: variant.id,
    title: variant.title,
    available: variant.available,
    price: priceIn(variant.price, currency),
    compare_at_price:
      variant.compare_at_price && priceIn(variant.compare_at_price, currency),
  }));
  const cheapest = variants.reduce((min, v) => (v.price < min.price ? v : min));

  return {
    handle: fixture.handle,
    title: fixture.title,
    vendor: fixture.vendor,
    tags: fixture.tags,
    // body_html is HTML by design, so it must skip auto-escaping. That is only
    // safe because it comes from a static fixture we wrote; sanitize real
    // merchant HTML first (e.g. DOMPurify).
    description: safe(fixture.body_html),
    variants,
    available: variants.some((v) => v.available),
    price: cheapest.price,
    compare_at_price: cheapest.compare_at_price,
    price_varies: variants.some((v) => v.price !== cheapest.price),
  };
}
