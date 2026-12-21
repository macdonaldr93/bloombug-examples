# Storefront example

A small Vite + React app, part of [bloombug-examples](../README.md), showing three libraries on a Shopify-style product page with a cart, driven by fixtures:

- `@bloombug/liquidlite`: [npm](https://www.npmjs.com/package/@bloombug/liquidlite), [GitHub](https://github.com/macdonaldr93/liquidlite)
- `@bloombug/react-money`: [npm](https://www.npmjs.com/package/@bloombug/react-money), [GitHub](https://github.com/macdonaldr93/bloombug-react-money)
- `@bloombug/money`, react-money's peer: [npm](https://www.npmjs.com/package/@bloombug/money), [GitHub](https://github.com/macdonaldr93/bloombug-money)

Needs Node >=22.13. `.npmrc` only installs releases at least 7 days old, except `@bloombug/*` packages.

```sh
npm install
npm run dev           # prints the local URL
npm run lint
npm run format:check  # or npm run format to fix
npm run typecheck
npm test              # vitest
npm run build
npm run preview       # serves the build
```

## What it shows

- **Liquid section**: `src/sections/product.liquid` is rendered by liquidlite with custom `money` and `money_with_currency` filters. As in Shopify themes, prices reach Liquid as integer minor units. Template errors show liquidlite's `LiquidError` message in place of the section.
- **Escaping**: output is auto-escaped, but only element text and quoted attributes are covered (not `href`/`src` URLs, unquoted attributes, `on*` handlers or `script`/`style`), so the template must be trusted; only the fixture's `body_html` is marked `safe()`.
- **Money in React**: `App` provides the market's Mint with `MintProvider`; `VariantPicker` uses `useMint` and `MoneyText`; `Cart` uses `MoneyText` and `useMoneyFormatter`. `src/cart.ts` does the exact Money arithmetic: `sum`, a rounded 10% discount, a `gte` free-shipping threshold, and `split(4)` for installments.
- **Markets**: USD, CAD, EUR and JPY each have one Mint. The same Mint formats the Liquid and React prices, so switching market changes both.

Fixtures in `src/fixtures/` use Shopify field names (`body_html`, `compare_at_price`, cart `variant_id`). Prices are per-currency maps of minor units standing in for Shopify Markets, not Shopify's exact shape.

## Where to look

| File                                           | What                                              |
| ---------------------------------------------- | ------------------------------------------------- |
| `src/markets.ts`                               | One Mint and Liquid money filters per market      |
| `src/sections/product.liquid`                  | The Liquid section                                |
| `src/components/LiquidSection.tsx`             | Renders it with liquidlite, handles `LiquidError` |
| `src/shopify.ts`                               | Fixture types and the Liquid `product` object     |
| `src/cart.ts`                                  | Cart totals with Money arithmetic                 |
| `src/components/VariantPicker.tsx`, `Cart.tsx` | react-money components and hooks                  |
| `test/`                                        | Vitest tests                                      |
