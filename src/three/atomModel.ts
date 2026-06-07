import * as THREE from "three";
import type { ElementModel } from "../data/elements";
import type { AtomMaterialSet } from "./atomMaterials";
import { atomScale, generateNucleusPositions, particleRadius, seededNoise, shellRadius } from "./atomGeometry";

export type Electron = {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  offset: number;
  tilt: number;
};

export type AtomModel = {
  root: THREE.Group;
  shellGroup: THREE.Group;
  electronGroup: THREE.Group;
  electrons: Electron[];
  orbitalCloud: THREE.Points;
};

export function createAtomModel(element: ElementModel, materials: AtomMaterialSet): AtomModel {
  const root = new THREE.Group();
  const shellGroup = new THREE.Group();
  const electronGroup = new THREE.Group();
  const electrons: Electron[] = [];
  const orbitalCloud = createOrbitalCloud(materials.orbital, element);

  root.add(shellGroup);
  root.add(electronGroup);
  root.add(orbitalCloud);
  root.scale.setScalar(atomScale(element.shells));

  orbitalCloud.visible = false;
  buildNucleus(root, materials, element);
  buildShells(shellGroup, materials.shell, element.shells);
  buildElectrons(electronGroup, electrons, materials.electron, element.shells);

  return {
    root,
    shellGroup,
    electronGroup,
    electrons,
    orbitalCloud
  };
}

function buildNucleus(root: THREE.Group, materials: AtomMaterialSet, element: ElementModel) {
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
