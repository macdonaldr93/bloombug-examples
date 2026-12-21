import { MoneyText, useMoneyFormatter } from '@bloombug/react-money';
import {
  DISCOUNT_CODE,
  summarizeCart,
  type CartLine,
  type CartSummary,
} from '../cart';
import type { Market } from '../markets';
import type { CartItem, Product } from '../shopify';

type QuantityChange = (variantId: number, quantity: number) => void;

interface Props {
  items: CartItem[];
  product: Product;
  market: Market;
  onQuantityChange: QuantityChange;
}

export function Cart({ items, product, market, onQuantityChange }: Props) {
  const summary = summarizeCart(items, product, market);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <h2>Cart ({count})</h2>
      {summary.lines.length === 0 ? (
        <p className="cart__empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart__lines">
            {summary.lines.map((line) => (
              <CartLineRow
                key={line.variant.id}
                line={line}
                onQuantityChange={onQuantityChange}
              />
            ))}
          </ul>
          <CartTotals summary={summary} />
        </>
      )}
    </>
  );
}

interface LineProps {
  line: CartLine;
  onQuantityChange: QuantityChange;
}

function CartLineRow({ line, onQuantityChange }: LineProps) {
  const { variant, unitPrice, linePrice } = line;
  return (
    <li className="cart__line">
      <div>
        <div className="cart__title">{variant.title}</div>
        <MoneyText money={unitPrice} className="muted" />{' '}
        <span className="muted">each</span>
      </div>
      <QuantityControl line={line} onQuantityChange={onQuantityChange} />
      <MoneyText money={linePrice} className="cart__line-price" />
    </li>
  );
}

function QuantityControl({ line, onQuantityChange }: LineProps) {
  const { variant, quantity } = line;
  return (
    <div className="qty" aria-label={`Quantity of ${variant.title}`}>
      <button
        type="button"
        onClick={() => {
          onQuantityChange(variant.id, quantity - 1);
        }}
        aria-label="Decrease"
      >
        −
      </button>
      <span>{quantity}</span>
      <button
        type="button"
        onClick={() => {
          onQuantityChange(variant.id, quantity + 1);
        }}
        aria-label="Increase"
      >
        +
      </button>
    </div>
  );
}

function CartTotals({ summary }: { summary: CartSummary }) {
  const format = useMoneyFormatter();
  const { subtotal, discount, shipping, total, installments } = summary;
  return (
    <>
      <dl className="cart__totals">
        <dt>Subtotal</dt>
        <dd>
          <MoneyText money={subtotal} />
        </dd>
        <dt>Discount ({DISCOUNT_CODE})</dt>
        <dd>
          <MoneyText money={discount.negate()} />
        </dd>
        <dt>Shipping</dt>
        <dd>{shipping.isZero() ? 'Free' : <MoneyText money={shipping} />}</dd>
        <dt className="cart__total">Total</dt>
        <dd className="cart__total">
          <MoneyText money={total} />
        </dd>
      </dl>
      <p className="muted">
        Or pay in 4: {installments.map(format).join(' · ')}
      </p>
    </>
  );
}
