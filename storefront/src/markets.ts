import type { Filter } from '@bloombug/liquidlite';
import { CAD, EUR, JPY, Mint, USD, type Currency } from '@bloombug/money';

export interface Market {
  id: string;
  label: string;
  locale: string;
  currency: Currency;
  /** Flat shipping rate and free-shipping threshold, in minor units. */
  shipping: { rate: number; freeOver: number };
  mint: Mint;
  filters: Record<string, Filter>;
}

/**
 * One Mint per market: its defaults let fromMinor() and format() run without
 * arguments, and the Liquid filters and MintProvider share it, so both sides
 * format prices the same way. Each Mint and its filters are built once:
 * liquidlite caches compiled templates per filters object, and MintProvider
 * re-renders consumers only when the Mint changes.
 */
function createMarket(market: Omit<Market, 'mint' | 'filters'>): Market {
  const { currency, locale } = market;
  const mint = new Mint({
    currencies: { [currency.isoCode]: currency },
    defaultCurrency: currency,
    defaultLocale: locale,
  });
  // Shopify-style money filters: integer minor units in (cents; yen for JPY),
  // formatted in the Mint's default currency and locale.
  const filters: Record<string, Filter> = {
    money: (cents: number) => mint.fromMinor(cents).format(),
    money_with_currency: (cents: number) => {
      const money = mint.fromMinor(cents);
      return `${money.format()} ${money.currency.isoCode}`;
    },
  };
  return { ...market, mint, filters };
}

export const markets: readonly Market[] = [
  {
    id: 'us',
    label: 'United States · USD',
    locale: 'en-US',
    currency: USD,
    shipping: { rate: 800, freeOver: 15000 },
  },
  {
    id: 'ca',
    label: 'Canada · CAD',
    locale: 'en-CA',
    currency: CAD,
    shipping: { rate: 1200, freeOver: 20000 },
  },
  {
    id: 'fr',
    label: 'France · EUR',
    locale: 'fr-FR',
    currency: EUR,
    shipping: { rate: 700, freeOver: 14000 },
  },
  {
    id: 'jp',
    label: '日本 · JPY',
    locale: 'ja-JP',
    currency: JPY,
    shipping: { rate: 1100, freeOver: 22000 },
  },
].map(createMarket);

export function getMarket(id: string): Market {
  const market = markets.find((m) => m.id === id);
  if (!market) throw new Error(`Unknown market ${id}`);
  return market;
}
