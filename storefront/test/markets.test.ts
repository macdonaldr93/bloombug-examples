import { render } from '@bloombug/liquidlite';
import { describe, expect, it } from 'vitest';
import { getMarket } from '../src/markets';

function renderIn(marketId: string, template: string) {
  return render(template, null, { filters: getMarket(marketId).filters });
}

describe('money filters', () => {
  it('formats minor units in the market currency and locale', () => {
    expect(renderIn('us', '{{ 4800 | money }}')).toBe('$48.00');
    expect(renderIn('jp', '{{ 7200 | money }}')).toBe('￥7,200');
    expect(renderIn('fr', '{{ 4400 | money }}')).toBe('44,00\u00a0€');
  });

  it('appends the ISO code for money_with_currency', () => {
    expect(renderIn('ca', '{{ 6500 | money_with_currency }}')).toBe(
      '$65.00 CAD'
    );
  });

  it('rejects an unknown market', () => {
    expect(() => getMarket('xx')).toThrow('Unknown market xx');
  });
});
