import { useState } from 'react';
import { Calculator } from 'lucide-react';

type UnitKey = 'acres' | 'gunthas' | 'sqft' | 'sqm';

const SQFT_PER_ACRE = 43560;
const SQFT_PER_GUNTHA = 1089; // 1 Acre = 40 Gunthas in Maharashtra
const SQFT_PER_SQM = 10.7639104;

export default function AreaConverter() {
  const [valueStr, setValueStr] = useState('1');
  const [unit, setUnit] = useState<UnitKey>('acres');

  const raw = Number.parseFloat(valueStr);
  const valid = Number.isFinite(raw) && raw >= 0 ? raw : 0;

  const baseSqFt =
    unit === 'acres'
      ? valid * SQFT_PER_ACRE
      : unit === 'gunthas'
        ? valid * SQFT_PER_GUNTHA
        : unit === 'sqm'
          ? valid * SQFT_PER_SQM
          : valid;

  const formatNum = (n: number, decimals = 2) => {
    if (n === 0) return '0';
    return n.toLocaleString('en-IN', {
      maximumFractionDigits: decimals,
    });
  };

  return (
    <div className="rounded-2xl border border-sand bg-ivory-card p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sand bg-sand-soft text-forest">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-medium text-forest sm:text-2xl">
              Maharashtra Land Area Quick Converter
            </h2>
            <p className="text-[13px] text-charcoal-muted">
              Standard Raigad &amp; Karjat–Pali conversion (1 Acre = 40 Gunthas = 43,560 sq. ft.)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="area-converter-input" className="sr-only">
            Land area quantity
          </label>
          <input
            id="area-converter-input"
            type="number"
            min="0"
            step="any"
            value={valueStr}
            onChange={(e) => setValueStr(e.target.value)}
            className="w-28 rounded-lg border border-border-strong bg-ivory px-3 py-2 text-base font-semibold text-forest tabular-nums focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 sm:text-sm"
          />
          <label htmlFor="area-converter-unit" className="sr-only">
            Land area unit
          </label>
          <select
            id="area-converter-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as UnitKey)}
            className="rounded-lg border border-border-strong bg-ivory px-3 py-2 text-base font-medium text-charcoal focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 sm:text-sm"
          >
            <option value="acres">Acres</option>
            <option value="gunthas">Gunthas</option>
            <option value="sqft">Sq. Ft.</option>
            <option value="sqm">Sq. Metres</option>
          </select>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-sand pt-4 sm:grid-cols-4">
        <div className="rounded-lg bg-sand-soft/55 px-3.5 py-2.5">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-charcoal-muted">
            Acres
          </span>
          <span className="mt-0.5 block font-serif text-xl font-medium text-forest tabular-nums">
            {formatNum(baseSqFt / SQFT_PER_ACRE, 2)}
          </span>
        </div>
        <div className="rounded-lg bg-sand-soft/55 px-3.5 py-2.5">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-charcoal-muted">
            Gunthas
          </span>
          <span className="mt-0.5 block font-serif text-xl font-medium text-forest tabular-nums">
            {formatNum(baseSqFt / SQFT_PER_GUNTHA, 1)}
          </span>
        </div>
        <div className="rounded-lg bg-sand-soft/55 px-3.5 py-2.5">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-charcoal-muted">
            Sq. Ft.
          </span>
          <span className="mt-0.5 block font-serif text-xl font-medium text-forest tabular-nums">
            {formatNum(baseSqFt, 0)}
          </span>
        </div>
        <div className="rounded-lg bg-sand-soft/55 px-3.5 py-2.5">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-charcoal-muted">
            Sq. Metres
          </span>
          <span className="mt-0.5 block font-serif text-xl font-medium text-forest tabular-nums">
            {formatNum(baseSqFt / SQFT_PER_SQM, 0)}
          </span>
        </div>
      </div>
    </div>
  );
}
