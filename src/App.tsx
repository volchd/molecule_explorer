import { useMemo, useState } from "react";
import { AtomViewport } from "./components/AtomViewport";
import { LearningPanel } from "./components/LearningPanel";
import { PeriodicTableHeader } from "./components/PeriodicTableHeader";
import { getElement, type ElementSymbol } from "./data/elements";
import type { AtomMode } from "./three/AtomScene";

export function App() {
  const [selected, setSelected] = useState<ElementSymbol>("O");
  const [mode, setMode] = useState<AtomMode>("simple");
  const [reactionNonce, setReactionNonce] = useState(0);
  const element = useMemo(() => getElement(selected), [selected]);

  return (
    <main className="app-shell">
      <PeriodicTableHeader selected={selected} onSelect={setSelected} />
      <div className="experience">
        <AtomViewport element={element} mode={mode} reactionNonce={reactionNonce} />
        <LearningPanel
          element={element}
          mode={mode}
          onModeChange={setMode}
          onReact={() => setReactionNonce((value) => value + 1)}
        />
      </div>
    </main>
  );
}
