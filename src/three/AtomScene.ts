import * as THREE from "three";
import type { ElementModel } from "../data/elements";
import { createAtomMaterials } from "./atomMaterials";

export type AtomMode = "simple" | "orbital";
export type ReactionState = "idle" | "reaction";

type Electron = {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  offset: number;
  tilt: number;
};

type MaterialSet = ReturnType<typeof createAtomMaterials>;

export class AtomScene {
  private readonly element: ElementModel;
  private readonly materials: MaterialSet;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  private readonly root = new THREE.Group();
  private readonly shellGroup = new THREE.Group();
  private readonly electronGroup = new THREE.Group();
  private readonly reactionGroup = new THREE.Group();
  private readonly electrons: Electron[] = [];
  private readonly orbitalCloud: THREE.Points;
  private renderer: THREE.WebGLRenderer | undefined;
  private frame = 0;
  private mode: AtomMode = "simple";
  private reactionState: ReactionState = "idle";
  private reactionStartedAt = 0;
  private resizeObserver: ResizeObserver | undefined;

  constructor(element: ElementModel) {
    this.element = element;
    this.materials = createAtomMaterials(element.accent);
    this.orbitalCloud = createOrbitalCloud(this.materials.orbital, element);

    this.camera.position.set(0, 1.3, 6.2);
    this.camera.lookAt(0, 0, 0);
    this.scene.background = new THREE.Color("#f8fbff");
    this.scene.add(this.root);
    this.root.add(this.shellGroup);
    this.root.add(this.electronGroup);
    this.root.add(this.reactionGroup);
    this.root.add(this.orbitalCloud);
    this.orbitalCloud.visible = false;

    const ambient = new THREE.AmbientLight("#e8f7ff", 1.4);
    const key = new THREE.DirectionalLight("#ffffff", 2.6);
    key.position.set(4, 5, 6);
    const rim = new THREE.PointLight(element.accent, 3.2, 12);
    rim.position.set(-4, 2, 3);
    this.scene.add(ambient, key, rim);

    this.root.scale.setScalar(atomScale(element.shells));
    buildNucleus(this.root, this.materials, element);
    buildShells(this.shellGroup, this.materials.shell, element.shells);
    buildElectrons(this.electronGroup, this.electrons, this.materials.electron, element.shells);
    buildReaction(this.reactionGroup, this.materials, element);
    this.reactionGroup.visible = false;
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
    this.orbitalCloud.visible = this.mode === "orbital";
    this.shellGroup.visible = this.mode === "simple";
    this.electronGroup.visible = this.mode === "simple";
  }

  playReaction() {
    if (this.element.reactions.length === 0) return;
    this.reactionState = "reaction";
    this.reactionStartedAt = performance.now() * 0.001;
    this.reactionGroup.visible = true;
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

    this.root.rotation.y = Math.sin(t * 0.35) * 0.18;
    this.root.rotation.x = Math.sin(t * 0.25) * 0.08;
    this.shellGroup.rotation.z = t * 0.08;
    this.orbitalCloud.rotation.y = t * 0.16;

    for (const electron of this.electrons) {
      const theta = t * electron.speed + electron.offset;
      electron.mesh.position.set(
        Math.cos(theta) * electron.radius,
        Math.sin(theta) * Math.sin(electron.tilt) * electron.radius,
        Math.sin(theta) * Math.cos(electron.tilt) * electron.radius
      );
    }

    if (this.reactionState === "reaction") {
      animateReaction(this.reactionGroup, t - this.reactionStartedAt);
    }

    this.renderer?.render(this.scene, this.camera);
  };
}

function buildNucleus(root: THREE.Group, materials: MaterialSet, element: ElementModel) {
  const totalParticles = element.protons + element.neutrons;
  const geometry = new THREE.SphereGeometry(particleRadius(totalParticles), 24, 24);
  const positions = generateNucleusPositions(totalParticles);

  positions.forEach(([x, y, z], index) => {
    const material = index < element.protons ? materials.proton : materials.neutron;
    const particle = new THREE.Mesh(geometry, material);
    particle.position.set(x, y, z);
    root.add(particle);
  });
}

function buildShells(group: THREE.Group, material: THREE.Material, shells: number[]) {
  shells.forEach((_, index) => {
    const radius = shellRadius(index);
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2);
    const points = curve.getPoints(128);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const shell = new THREE.LineLoop(geometry, material);
    shell.rotation.x = Math.PI / 2;
    shell.rotation.y = index % 2 === 0 ? 0.45 : -0.35;
    group.add(shell);
  });
}

function buildElectrons(
  group: THREE.Group,
  electrons: Electron[],
  material: THREE.Material,
  shells: number[]
) {
  const geometry = new THREE.SphereGeometry(0.075, 24, 24);

  shells.forEach((count, shellIndex) => {
    const radius = shellRadius(shellIndex);
    const baseSpeed = Math.max(0.52, 1.45 - shellIndex * 0.32);
    const tilt = 0.8 + shellIndex * 0.45;
    for (let index = 0; index < count; index += 1) {
      const mesh = new THREE.Mesh(geometry, material);
      group.add(mesh);
      electrons.push({
        mesh,
        radius,
        speed: baseSpeed + index * 0.02,
        offset: (Math.PI * 2 * index) / count + shellIndex * 0.4,
        tilt: tilt + index * 0.12
      });
    }
  });
}

function createOrbitalCloud(material: THREE.PointsMaterial, element: ElementModel) {
  const count = Math.max(120, element.atomicNumber * 65);
  const outerRadius = shellRadius(element.shells.length - 1) + 0.55;
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const radius = 0.45 + seededNoise(index, element.atomicNumber) * outerRadius;
    const theta = seededNoise(index + 17, element.atomicNumber) * Math.PI * 2;
    const phi = Math.acos(2 * seededNoise(index + 37, element.atomicNumber) - 1);
    positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[index * 3 + 2] = radius * Math.cos(phi);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return new THREE.Points(geometry, material);
}

function buildReaction(group: THREE.Group, materials: MaterialSet, element: ElementModel) {
  if (!element.reactions.some((reaction) => reaction.id === "water")) return;

  const centerAtom = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 32), materials.electron);
  centerAtom.name = "reaction-center";
  centerAtom.position.set(0, -2.2, 0);
  group.add(centerAtom);

  const hydrogenGeometry = new THREE.SphereGeometry(0.16, 24, 24);
  const leftHydrogen = new THREE.Mesh(hydrogenGeometry, materials.hydrogen);
  const rightHydrogen = new THREE.Mesh(hydrogenGeometry, materials.hydrogen);
  leftHydrogen.name = "left-hydrogen";
  rightHydrogen.name = "right-hydrogen";
  group.add(leftHydrogen, rightHydrogen);

  const bondGeometry = new THREE.CylinderGeometry(0.025, 0.025, 0.7, 16);
  const leftBond = new THREE.Mesh(bondGeometry, materials.waterBond);
  const rightBond = new THREE.Mesh(bondGeometry, materials.waterBond);
  leftBond.name = "left-bond";
  rightBond.name = "right-bond";
  group.add(leftBond, rightBond);
}

function animateReaction(group: THREE.Group, t: number) {
  const progress = Math.min(t / 1.8, 1);
  const eased = 1 - Math.pow(1 - progress, 3);
  const leftHydrogen = group.getObjectByName("left-hydrogen");
  const rightHydrogen = group.getObjectByName("right-hydrogen");
  const leftBond = group.getObjectByName("left-bond");
  const rightBond = group.getObjectByName("right-bond");

  leftHydrogen?.position.set(-2.3 + eased * 1.65, -2.2 + Math.sin(progress * Math.PI) * 0.35, 0);
  rightHydrogen?.position.set(2.3 - eased * 1.65, -2.2 + Math.sin(progress * Math.PI) * 0.35, 0);

  if (leftBond && rightBond) {
    leftBond.position.set(-0.34, -2.2, 0);
    rightBond.position.set(0.34, -2.2, 0);
    leftBond.rotation.z = -0.95;
    rightBond.rotation.z = 0.95;
    leftBond.visible = progress > 0.55;
    rightBond.visible = progress > 0.55;
  }
}

function shellRadius(shellIndex: number) {
  return 1.15 + shellIndex * 0.82;
}

function atomScale(shells: number[]) {
  const outerRadius = shellRadius(shells.length - 1) + 0.65;
  return Math.min(1, 3.75 / outerRadius);
}

function particleRadius(totalParticles: number) {
  if (totalParticles <= 2) return 0.2;
  if (totalParticles <= 12) return 0.18;
  return 0.16;
}

function generateNucleusPositions(count: number): Array<[number, number, number]> {
  if (count === 0) return [];

  const positions: Array<[number, number, number]> = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const cloudRadius = Math.min(0.42, 0.12 + Math.cbrt(count) * 0.13);

  for (let index = 0; index < count; index += 1) {
    const y = count === 1 ? 0 : 1 - (index / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * index;
    positions.push([
      Math.cos(theta) * radiusAtY * cloudRadius,
      y * cloudRadius,
      Math.sin(theta) * radiusAtY * cloudRadius
    ]);
  }

  return positions;
}

function seededNoise(index: number, seed: number) {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}
