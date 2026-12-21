import { LiquidError, render } from '@bloombug/liquidlite';
import type { Market } from '../markets';
import { toLiquidProduct, type Product } from '../shopify';

interface Props {
  template: string;
  product: Product;
  market: Market;
}

/**
 * The output goes into dangerouslySetInnerHTML, so the template must be
 * trusted. Escaping covers element text and quoted attributes only, not
 * href/src URLs, unquoted attributes, on* handlers or script/style. Never
 * pass untrusted data through safe() or | raw.
 */
export function LiquidSection({ template, product, market }: Props) {
  let html: string;
  try {
    const variables = {
      product: toLiquidProduct(product, market.currency.isoCode),
    };
    html = render(template, variables, { filters: market.filters });
  } catch (error) {
    if (error instanceof LiquidError)
      return <pre className="error">{error.message}</pre>;
    throw error;
  }
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
