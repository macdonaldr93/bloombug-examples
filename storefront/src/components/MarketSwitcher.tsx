import { getMarket, markets, type Market } from '../markets';

interface Props {
  value: Market;
  onChange: (market: Market) => void;
}

export function MarketSwitcher({ value, onChange }: Props) {
  return (
    <label className="market-switcher">
      Market
      <select
        value={value.id}
        onChange={(event) => {
          onChange(getMarket(event.target.value));
        }}
      >
        {markets.map((market) => (
          <option key={market.id} value={market.id}>
            {market.label}
          </option>
        ))}
      </select>
    </label>
  );
}
