import { Atom, Droplets, RotateCcw, Sparkles } from "lucide-react";
import type { ElementModel } from "../data/elements";
import type { AtomMode } from "../three/createOxygenScene";

type LearningPanelProps = {
  element: ElementModel;
  mode: AtomMode;
  onModeChange(mode: AtomMode): void;
  onReact(): void;
};

export function LearningPanel({ element, mode, onModeChange, onReact }: LearningPanelProps) {
  const reaction = element.reactions[0];

  return (
    <aside className="learning-panel" aria-label={`${element.name} facts`}>
      <div className="element-kicker">Selected element</div>
      <div className="element-heading">
        <div className="element-symbol">{element.symbol}</div>
        <div>
          <h1>{element.name}</h1>
          <p>Atomic number {element.atomicNumber}</p>
        </div>
      </div>

      <div className="mode-control" role="group" aria-label="Atom view">
        <button
          className={mode === "simple" ? "active" : ""}
          type="button"
          onClick={() => onModeChange("simple")}
        >
          <Atom aria-hidden="true" size={18} />
          Simple
        </button>
        <button
          className={mode === "orbital" ? "active" : ""}
          type="button"
          onClick={() => onModeChange("orbital")}
        >
          <Sparkles aria-hidden="true" size={18} />
          Orbital
        </button>
      </div>

      <ul className="fact-list">
        {element.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>

      {reaction ? (
        <div className="reaction-panel">
          <div>
            <div className="reaction-label">{reaction.label}</div>
            <div className="equation">{reaction.equation}</div>
            <p>{reaction.result}</p>
          </div>
          <button className="reaction-button" type="button" onClick={onReact}>
            <Droplets aria-hidden="true" size={20} />
            Animate
          </button>
        </div>
      ) : null}

      <button className="reset-button" type="button" onClick={() => onModeChange("simple")}>
        <RotateCcw aria-hidden="true" size={18} />
        Reset view
      </button>
    </aside>
  );
}
