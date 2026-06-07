import type { CSSProperties } from "react";
import type { ElementSymbol } from "../data/elements";
import { periodicTablePreview } from "../data/elements";

type PeriodicTableHeaderProps = {
  selected: ElementSymbol;
  onSelect(symbol: ElementSymbol): void;
};

export function PeriodicTableHeader({ selected, onSelect }: PeriodicTableHeaderProps) {
  return (
    <header className="periodic-header" aria-label="Periodic table">
      <div className="brand">
        <span className="brand-mark">O</span>
        <span>Molecule Explorer</span>
      </div>
      <div className="table-strip" aria-label="Full periodic table">
        {periodicTablePreview.map((element) => {
          const isSelected = element.symbol === selected;
          const enabled = element.enabled;
          const tilePosition = {
            gridColumn: element.group,
            gridRow: element.period
          } satisfies CSSProperties;

          return (
            <button
              key={element.symbol}
              className={`element-tile ${isSelected ? "selected" : ""}`}
              type="button"
              disabled={!enabled}
              style={tilePosition}
              aria-pressed={isSelected}
              aria-label={enabled ? `Select ${element.name}` : `${element.name} coming later`}
              onClick={() => enabled && onSelect(element.symbol as ElementSymbol)}
            >
              <small className="atomic-number">{element.atomicNumber}</small>
              <span>{element.symbol}</span>
              <small className="element-name">{element.name}</small>
            </button>
          );
        })}
      </div>
    </header>
  );
}
