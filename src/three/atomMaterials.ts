import * as THREE from "three";

export const ATOM_COLORS = {
  proton: "#ff5f57",
  neutron: "#f4d35e",
  electron: "#66e2ff",
  hydrogen: "#f2c94c",
  waterBond: "#f7faff"
} as const;

export function createAtomMaterials(accent = "#39a0ff") {
  return {
    proton: new THREE.MeshStandardMaterial({
      color: ATOM_COLORS.proton,
      emissive: "#40110f",
      roughness: 0.5,
      metalness: 0.05
    }),
    neutron: new THREE.MeshStandardMaterial({
      color: ATOM_COLORS.neutron,
      emissive: "#352d08",
      roughness: 0.6,
      metalness: 0.02
    }),
    electron: new THREE.MeshStandardMaterial({
      color: ATOM_COLORS.electron,
      emissive: ATOM_COLORS.electron,
      roughness: 0.25,
      metalness: 0.1
    }),
    shell: new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.24
    }),
    orbital: new THREE.PointsMaterial({
      color: ATOM_COLORS.electron,
      size: 0.045,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    }),
    hydrogen: new THREE.MeshStandardMaterial({
      color: ATOM_COLORS.hydrogen,
      emissive: "#3c2b06",
      roughness: 0.4
    }),
    waterBond: new THREE.MeshStandardMaterial({
      color: ATOM_COLORS.waterBond,
      emissive: "#1a3550",
      roughness: 0.3
    })
  };
}

export type AtomMaterialSet = ReturnType<typeof createAtomMaterials>;
