import { render } from '@bloombug/liquidlite';
import { describe, expect, it } from 'vitest';
import { getMarket } from '../src/markets';
import { product, toLiquidProduct } from '../src/shopify';
import template from '../src/sections/product.liquid?raw';

const us = getMarket('us');
const fr = getMarket('fr');
function renderProduct(fixture = product) {
  return render(
    template,
    { product: toLiquidProduct(fixture, 'USD') },
    { filters: us.filters }
  );
}

describe('product section', () => {
  it('renders the price range and sale savings', () => {
    const html = renderProduct();
    expect(html).toContain('From <span>$48.00</span>');
    expect(html).toContain('<s>$60.00</s>');
    expect(html).toContain('Save $12.00');
  });

  it('formats EUR exactly as MoneyText would', () => {
    const html = render(
      template,
      { product: toLiquidProduct(product, 'EUR') },
      { filters: fr.filters }
    );
    const price = fr.mint.fromMinor(4400).format();
    expect(price).toBe('44,00\u00a0€');
    expect(html).toContain(`<span>${price}</span>`);
    expect(html).toContain(`${price} EUR`);
  });

  it('keeps the trusted description HTML', () => {
    expect(renderProduct()).toContain('<strong>five tool pockets</strong>');
  });

  it('escapes untrusted fields', () => {
    const html = renderProduct({
      ...product,
      title: '<script>alert(1)</script>',
      vendor: 'Bloombug & Co.',
    });
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('Bloombug &amp; Co.');
  });
});
