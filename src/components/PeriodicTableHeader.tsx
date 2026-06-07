import type { CSSProperties } from "react";
import type { ElementSymbol } from "../data/elements";
import { elementCategoryLabels, elementCategoryOrder, periodicTablePreview } from "../data/elements";

type PeriodicTableHeaderProps = {
  selected: ElementSymbol;
  onSelect(symbol: ElementSymbol): void;
};

export function PeriodicTableHeader({ selected, onSelect }: PeriodicTableHeaderProps) {
  return (
    <header className="periodic-header" aria-label="Periodic table">
      <div className="header-meta">
        <div className="brand">
          <span className="brand-mark">O</span>
          <span>Molecule Explorer</span>
        </div>
        <div className="category-key" aria-label="Element type color key">
          {elementCategoryOrder.map((category) => (
            <span key={category} className="category-key-item">
              <span className={`category-swatch category-${category}`} aria-hidden="true" />
              {elementCategoryLabels[category]}
            </span>
          ))}
        </div>
      </div>
      <div className="table-strip" aria-label="Full periodic table">
        {periodicTablePreview.map((element) => {
          const isSelected = element.symbol === selected;
          const enabled = element.enabled;
          const categoryLabel = elementCategoryLabels[element.category];
          const tilePosition = {
            gridColumn: element.group,
            gridRow: element.period
          } satisfies CSSProperties;

          return (
            <button
              key={element.symbol}
              className={`element-tile category-${element.category} ${isSelected ? "selected" : ""}`}
              type="button"
              disabled={!enabled}
              style={tilePosition}
              aria-pressed={isSelected}
              aria-label={
                enabled
                  ? `Select ${element.name}, ${categoryLabel}`
                  : `${element.name}, ${categoryLabel} coming later`
              }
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
