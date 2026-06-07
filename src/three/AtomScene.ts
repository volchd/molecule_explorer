import * as THREE from "three";
import type { ElementModel } from "../data/elements";
import { createAtomMaterials, type AtomMaterialSet } from "./atomMaterials";
import { createAtomModel, type AtomModel } from "./atomModel";
import { createWaterReaction, type WaterReaction } from "./reactions/waterReaction";

export type AtomMode = "simple" | "orbital";
export type ReactionState = "idle" | "reaction";

export class AtomScene {
  private readonly materials: AtomMaterialSet;
  private readonly atom: AtomModel;
  private readonly reaction: WaterReaction | undefined;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  private renderer: THREE.WebGLRenderer | undefined;
  private frame = 0;
  private mode: AtomMode = "simple";
  private reactionState: ReactionState = "idle";
  private reactionStartedAt = 0;
  private resizeObserver: ResizeObserver | undefined;

  constructor(element: ElementModel) {
    this.materials = createAtomMaterials(element.accent);
    this.atom = createAtomModel(element, this.materials);
    this.reaction = createWaterReaction(element, this.materials);

    this.camera.position.set(0, 1.3, 6.2);
    this.camera.lookAt(0, 0, 0);
    this.scene.background = new THREE.Color("#f8fbff");
    this.scene.add(this.atom.root);

    const ambient = new THREE.AmbientLight("#e8f7ff", 1.4);
    const key = new THREE.DirectionalLight("#ffffff", 2.6);
    key.position.set(4, 5, 6);
    const rim = new THREE.PointLight(element.accent, 3.2, 12);
    rim.position.set(-4, 2, 3);
    this.scene.add(ambient, key, rim);

    if (this.reaction) {
      this.atom.root.add(this.reaction.group);
    }
  }

  mount(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    const resize = () => {
      if (!this.renderer) return;
      const width = Math.max(container.clientWidth, 320);
      const height = Math.max(container.clientHeight, 320);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height, false);
    };

    this.resizeObserver = new ResizeObserver(resize);
    this.resizeObserver.observe(container);
    resize();
    this.animate();
  }

  setMode(nextMode: AtomMode) {
    this.mode = nextMode;
    this.atom.orbitalCloud.visible = this.mode === "orbital";
    this.atom.shellGroup.visible = this.mode === "simple";
    this.atom.electronGroup.visible = this.mode === "simple";
  }

  playReaction() {
    if (!this.reaction) return;
    this.reactionState = "reaction";
    this.reactionStartedAt = performance.now() * 0.001;
    this.reaction.group.visible = true;
  }

  dispose() {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }
    this.resizeObserver?.disconnect();
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.LineLoop) {
        object.geometry.dispose();
        const material = object.material;
        if (Array.isArray(material)) {
          material.forEach((item) => item.dispose());
        } else {
          material.dispose();
        }
      }
    });
    this.renderer?.dispose();
    this.renderer?.domElement.remove();
  }

  private animate = (time = 0) => {
    this.frame = requestAnimationFrame(this.animate);
    const t = time * 0.001;

    this.atom.root.rotation.y = Math.sin(t * 0.35) * 0.18;
    this.atom.root.rotation.x = Math.sin(t * 0.25) * 0.08;
    this.atom.shellGroup.rotation.z = t * 0.08;
    this.atom.orbitalCloud.rotation.y = t * 0.16;

    for (const electron of this.atom.electrons) {
      const theta = t * electron.speed + electron.offset;
      electron.mesh.position.set(
        Math.cos(theta) * electron.radius,
        Math.sin(theta) * Math.sin(electron.tilt) * electron.radius,
        Math.sin(theta) * Math.cos(electron.tilt) * electron.radius
      );
    }

    if (this.reactionState === "reaction" && this.reaction) {
      this.reaction.animate(t - this.reactionStartedAt);
    }

    this.renderer?.render(this.scene, this.camera);
  };
}
