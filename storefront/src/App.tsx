import { MintProvider } from '@bloombug/react-money';
import { useState } from 'react';
import { addToCart, setQuantity } from './cart';
import { Cart } from './components/Cart';
import { LiquidSection } from './components/LiquidSection';
import { MarketSwitcher } from './components/MarketSwitcher';
import { VariantPicker } from './components/VariantPicker';
import { getMarket, type Market } from './markets';
import productTemplate from './sections/product.liquid?raw';
import { initialCart, product } from './shopify';

export function App() {
  const [market, setMarket] = useState(() => getMarket('us'));
  const [items, setItems] = useState(initialCart);

  function add(variantId: number) {
    setItems((current) => addToCart(current, variantId));
  }

  function changeQuantity(variantId: number, quantity: number) {
    setItems((current) => setQuantity(current, variantId, quantity));
  }

  return (
    <MintProvider mint={market.mint}>
      <Header market={market} onMarketChange={setMarket} />
      <main className="layout">
        <ProductColumn market={market} onAdd={add} />
        <aside className="cart">
          <p className="caption">React + @bloombug/react-money</p>
          <Cart
            items={items}
            product={product}
            market={market}
            onQuantityChange={changeQuantity}
          />
        </aside>
      </main>
      <TemplateSource />
    </MintProvider>
  );
}

function Header({
  market,
  onMarketChange,
}: {
  market: Market;
  onMarketChange: (market: Market) => void;
}) {
  return (
    <header className="header">
      <span className="brand">Bloombug</span>
      <MarketSwitcher value={market} onChange={onMarketChange} />
    </header>
  );
}

function ProductColumn({
  market,
  onAdd,
}: {
  market: Market;
  onAdd: (variantId: number) => void;
}) {
  return (
    <div>
      <p className="caption">Rendered by @bloombug/liquidlite</p>
      <LiquidSection
        template={productTemplate}
        product={product}
        market={market}
      />
      <p className="caption">React + @bloombug/react-money</p>
      <VariantPicker
        variants={product.variants}
        currency={market.currency.isoCode}
        onAdd={onAdd}
      />
    </div>
  );
}

function TemplateSource() {
  return (
    <details className="under-the-hood">
      <summary>Under the hood: the Liquid template</summary>
      <p className="muted">
        Rendered by <code>@bloombug/liquidlite</code> with custom{' '}
        <code>money</code> filters backed by the market&apos;s Mint. Prices
        reach Liquid as integer minor units, as in Shopify themes.
      </p>
      <pre>{productTemplate}</pre>
    </details>
  );
}
