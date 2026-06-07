import type { ElementSymbol } from "../data/elements";
import { periodicTablePreview } from "../data/elements";

type PeriodicTableHeaderProps = {
  selected: ElementSymbol;
  onSelect(symbol: ElementSymbol): void;
};

export function PeriodicTableHeader({ selected, onSelect }: PeriodicTableHeaderProps) {
  return (
    <header className="periodic-header" aria-label="Periodic table preview">
      <div className="brand">
        <span className="brand-mark">O</span>
        <span>Molecule Explorer</span>
      </div>
      <div className="table-strip">
        {periodicTablePreview.map((element) => {
          const isSelected = element.symbol === selected;
          const enabled = element.enabled;
          return (
            <button
              key={element.symbol}
              className={`element-tile ${isSelected ? "selected" : ""}`}
              type="button"
              disabled={!enabled}
              aria-pressed={isSelected}
              aria-label={enabled ? `Select ${element.name}` : `${element.name} coming later`}
              onClick={() => enabled && onSelect(element.symbol as ElementSymbol)}
            >
              <span>{element.symbol}</span>
              <small>{element.name}</small>
            </button>
          );
        })}
      </div>
    </header>
  );
}
