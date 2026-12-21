import { MoneyText, useMint } from '@bloombug/react-money';
import { priceIn, type Variant } from '../shopify';

interface Props {
  variants: Variant[];
  currency: string;
  onAdd: (variantId: number) => void;
}

export function VariantPicker({ variants, currency, onAdd }: Props) {
  return (
    <ul className="variants">
      {variants.map((variant) => (
        <VariantRow
          key={variant.id}
          variant={variant}
          currency={currency}
          onAdd={onAdd}
        />
      ))}
    </ul>
  );
}

interface RowProps {
  variant: Variant;
  currency: string;
  onAdd: (variantId: number) => void;
}

function VariantRow({ variant, currency, onAdd }: RowProps) {
  // useMint() methods are bound, so destructuring is safe.
  const { fromMinor } = useMint();
  const price = fromMinor(priceIn(variant.price, currency));
  const compareAt =
    variant.compare_at_price &&
    fromMinor(priceIn(variant.compare_at_price, currency));

  return (
    <li className="variant">
      <span className="variant__title">{variant.title}</span>
      <span className="variant__price">
        <MoneyText money={price} />
        {/* Money can't use > (valueOf throws), so use gt(). */}
        {compareAt?.gt(price) === true && (
          <MoneyText money={compareAt} className="was" />
        )}
      </span>
      <button
        type="button"
        disabled={!variant.available}
        onClick={() => {
          onAdd(variant.id);
        }}
      >
        {variant.available ? 'Add to cart' : 'Sold out'}
      </button>
    </li>
  );
}
