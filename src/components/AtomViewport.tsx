import { AlertTriangle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ElementModel } from "../data/elements";
import { AtomScene, type AtomMode } from "../three/AtomScene";

type AtomViewportProps = {
  element: ElementModel;
  mode: AtomMode;
  reactionNonce: number;
};

export function AtomViewport({ element, mode, reactionNonce }: AtomViewportProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<AtomScene | null>(null);
  const [sceneError, setSceneError] = useState(false);

  useEffect(() => {
    if (import.meta.env.MODE === "test") {
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    try {
      setSceneError(false);
      const scene = new AtomScene(element);
      scene.mount(host);
      scene.setMode(mode);
      sceneRef.current = scene;
    } catch {
      setSceneError(true);
    }

    return () => {
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [element]);

  useEffect(() => {
    sceneRef.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    if (reactionNonce > 0) {
      sceneRef.current?.playReaction();
    }
  }, [reactionNonce]);

  return (
    <section className="atom-stage" aria-label={`Animated ${element.name} atom`}>
      <div ref={hostRef} className="atom-canvas">
        {import.meta.env.MODE === "test" ? <div data-testid="scene-stub" /> : null}
        {sceneError ? (
          <div className="scene-fallback" role="status">
            <AlertTriangle aria-hidden="true" size={28} />
            <span>3D renderer unavailable</span>
          </div>
        ) : null}
      </div>
      <div className="atom-legend" aria-label="Atom model legend">
        <div className="legend-item">
          <span className="legend-swatch proton" aria-hidden="true" />
          <span>Proton</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch neutron" aria-hidden="true" />
          <span>Neutron</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch electron" aria-hidden="true" />
          <span>Electron</span>
        </div>
        <div className="legend-item">
          <span className="legend-line shell" aria-hidden="true" />
          <span>Shell path</span>
        </div>
        <div className="legend-item">
          <span className="legend-swatch orbital" aria-hidden="true" />
          <span>Orbital cloud</span>
        </div>
      </div>
      <div className="atom-stats" aria-label={`${element.name} atom counts`}>
        <span>{element.protons} protons</span>
        <span>{element.neutrons} neutrons</span>
        <span>{element.shells.reduce((total, count) => total + count, 0)} electrons</span>
      </div>
    </section>
  );
}
