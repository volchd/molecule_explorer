import * as THREE from "three";
import { createAtomMaterials } from "./atomMaterials";

export type AtomMode = "simple" | "orbital";
export type ReactionState = "idle" | "reaction";

export type OxygenSceneController = {
  mount(container: HTMLElement): void;
  setMode(mode: AtomMode): void;
  playReaction(): void;
  dispose(): void;
};

type Electron = {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  offset: number;
  tilt: number;
};

const nucleusPositions = [
  [-0.28, 0.12, 0.05],
  [0.18, -0.08, -0.1],
  [0.06, 0.25, 0.18],
  [-0.08, -0.24, 0.16],
  [0.29, 0.18, -0.03],
  [-0.22, -0.1, -0.21],
  [0.02, 0.02, 0.31],
  [0.16, -0.29, 0.02],
  [-0.34, 0.02, -0.12],
  [0.34, -0.02, 0.14],
  [-0.04, 0.35, -0.04],
  [0.08, -0.36, -0.12],
  [-0.16, 0.18, 0.28],
  [0.22, 0.08, -0.28],
  [-0.28, -0.22, 0.02],
  [0.28, 0.28, 0.08]
];

export function createOxygenScene(): OxygenSceneController {
  const materials = createAtomMaterials();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  const root = new THREE.Group();
  const shellGroup = new THREE.Group();
  const electronGroup = new THREE.Group();
  const reactionGroup = new THREE.Group();
  const orbitalCloud = createOrbitalCloud(materials.orbital);
  const electrons: Electron[] = [];

  let renderer: THREE.WebGLRenderer | undefined;
  let frame = 0;
  let mode: AtomMode = "simple";
  let reactionState: ReactionState = "idle";
  let reactionStartedAt = 0;
  let resizeObserver: ResizeObserver | undefined;

  camera.position.set(0, 1.3, 6.2);
  camera.lookAt(0, 0, 0);
  scene.background = new THREE.Color("#f8fbff");
  scene.add(root);
  root.add(shellGroup);
  root.add(electronGroup);
  root.add(reactionGroup);
  root.add(orbitalCloud);
  orbitalCloud.visible = false;

  const ambient = new THREE.AmbientLight("#e8f7ff", 1.4);
  const key = new THREE.DirectionalLight("#ffffff", 2.6);
  key.position.set(4, 5, 6);
  const rim = new THREE.PointLight("#72d7ff", 3.2, 12);
  rim.position.set(-4, 2, 3);
  scene.add(ambient, key, rim);

  buildNucleus(root, materials);
  buildShells(shellGroup, materials.shell);
  buildElectrons(electronGroup, electrons, materials.electron);
  buildWaterReaction(reactionGroup, materials);
  reactionGroup.visible = false;

  function mount(container: HTMLElement) {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const resize = () => {
      if (!renderer) return;
      const width = Math.max(container.clientWidth, 320);
      const height = Math.max(container.clientHeight, 320);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();
    animate();
  }

  function animate(time = 0) {
    frame = requestAnimationFrame(animate);
    const t = time * 0.001;

    root.rotation.y = Math.sin(t * 0.35) * 0.18;
    root.rotation.x = Math.sin(t * 0.25) * 0.08;
    shellGroup.rotation.z = t * 0.08;
    orbitalCloud.rotation.y = t * 0.16;

    for (const electron of electrons) {
      const theta = t * electron.speed + electron.offset;
      electron.mesh.position.set(
        Math.cos(theta) * electron.radius,
        Math.sin(theta) * Math.sin(electron.tilt) * electron.radius,
        Math.sin(theta) * Math.cos(electron.tilt) * electron.radius
      );
    }

    if (reactionState === "reaction") {
      animateReaction(reactionGroup, t - reactionStartedAt);
    }

    renderer?.render(scene, camera);
  }

  function setMode(nextMode: AtomMode) {
    mode = nextMode;
    orbitalCloud.visible = mode === "orbital";
    shellGroup.visible = mode === "simple";
    electronGroup.visible = mode === "simple";
  }

  function playReaction() {
    reactionState = "reaction";
    reactionStartedAt = performance.now() * 0.001;
    reactionGroup.visible = true;
  }

  function dispose() {
    if (frame) {
      cancelAnimationFrame(frame);
    }
    resizeObserver?.disconnect();
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
        object.geometry.dispose();
        const material = object.material;
        if (Array.isArray(material)) {
          material.forEach((item) => item.dispose());
        } else {
          material.dispose();
        }
      }
    });
    renderer?.dispose();
    renderer?.domElement.remove();
  }

  return { mount, setMode, playReaction, dispose };
}

function buildNucleus(root: THREE.Group, materials: ReturnType<typeof createAtomMaterials>) {
  const geometry = new THREE.SphereGeometry(0.18, 24, 24);
  nucleusPositions.forEach(([x, y, z], index) => {
    const material = index % 2 === 0 ? materials.proton : materials.neutron;
    const particle = new THREE.Mesh(geometry, material);
    particle.position.set(x, y, z);
    root.add(particle);
  });
}

function buildShells(group: THREE.Group, material: THREE.Material) {
  [1.25, 2.05].forEach((radius, index) => {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2);
    const points = curve.getPoints(128);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const shell = new THREE.LineLoop(geometry, material);
    shell.rotation.x = Math.PI / 2;
    shell.rotation.y = index === 0 ? 0.45 : -0.35;
    group.add(shell);
  });
}

function buildElectrons(group: THREE.Group, electrons: Electron[], material: THREE.Material) {
  const geometry = new THREE.SphereGeometry(0.075, 24, 24);
  const shellConfig = [
    { count: 2, radius: 1.25, speed: 1.45, tilt: 0.8 },
    { count: 6, radius: 2.05, speed: 0.85, tilt: 1.25 }
  ];

  shellConfig.forEach((shell, shellIndex) => {
    for (let index = 0; index < shell.count; index += 1) {
      const mesh = new THREE.Mesh(geometry, material);
      group.add(mesh);
      electrons.push({
        mesh,
        radius: shell.radius,
        speed: shell.speed + index * 0.02,
        offset: (Math.PI * 2 * index) / shell.count + shellIndex * 0.4,
        tilt: shell.tilt + index * 0.12
      });
    }
  });
}

function createOrbitalCloud(material: THREE.PointsMaterial) {
  const count = 520;
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const radius = 0.7 + Math.random() * 1.9;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[index * 3 + 2] = radius * Math.cos(phi);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return new THREE.Points(geometry, material);
}

function buildWaterReaction(group: THREE.Group, materials: ReturnType<typeof createAtomMaterials>) {
  const oxygen = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 32), materials.electron);
  oxygen.name = "reaction-oxygen";
  oxygen.position.set(0, -2.2, 0);
  group.add(oxygen);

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
