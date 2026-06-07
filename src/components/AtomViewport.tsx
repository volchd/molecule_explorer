import { AlertTriangle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AtomMode } from "../three/createOxygenScene";
import { createOxygenScene } from "../three/createOxygenScene";

type AtomViewportProps = {
  mode: AtomMode;
  reactionNonce: number;
};

export function AtomViewport({ mode, reactionNonce }: AtomViewportProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<ReturnType<typeof createOxygenScene> | null>(null);
  const [sceneError, setSceneError] = useState(false);

  useEffect(() => {
    if (import.meta.env.MODE === "test") {
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    try {
      const scene = createOxygenScene();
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
  }, []);

  useEffect(() => {
    sceneRef.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    if (reactionNonce > 0) {
      sceneRef.current?.playReaction();
    }
  }, [reactionNonce]);

  return (
    <section className="atom-stage" aria-label="Animated Oxygen atom">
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
      <div className="atom-stats" aria-label="Oxygen atom counts">
        <span>8 protons</span>
        <span>8 neutrons</span>
        <span>8 electrons</span>
      </div>
    </section>
  );
}
