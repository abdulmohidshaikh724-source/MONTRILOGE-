import { SUPPORTED_CURRENCIES, type CurrencyCode } from '../lib/validation';
import { CURRENCIES } from '../lib/currency';
import { useCurrency } from '../contexts/CurrencyContext';

export function CurrencySelector({ compact = false }: { compact?: boolean }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <label className="inline-flex items-center gap-2 text-xs text-[#9996A2] whitespace-nowrap shrink-0">
      {!compact && <span>Currency</span>}
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        aria-label="Select display currency"
        className="bg-[#17191E] border border-white/15 text-[#D0D1D0] text-xs px-2.5 py-1.5 font-mono focus:border-[#287BFF] cursor-pointer"
      >
        {SUPPORTED_CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {code} — {CURRENCIES[code].label}
          </option>
        ))}
      </select>
    </label>
  );
}
