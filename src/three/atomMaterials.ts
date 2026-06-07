import * as THREE from "three";

export function createAtomMaterials(accent = "#39a0ff") {
  return {
    proton: new THREE.MeshStandardMaterial({
      color: "#ff5f57",
      emissive: "#40110f",
      roughness: 0.5,
      metalness: 0.05
    }),
    neutron: new THREE.MeshStandardMaterial({
      color: "#f4d35e",
      emissive: "#352d08",
      roughness: 0.6,
      metalness: 0.02
    }),
    electron: new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      roughness: 0.25,
      metalness: 0.1
    }),
    shell: new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.24
    }),
    orbital: new THREE.PointsMaterial({
      color: accent,
      size: 0.045,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    }),
    hydrogen: new THREE.MeshStandardMaterial({
      color: "#f2c94c",
      emissive: "#3c2b06",
      roughness: 0.4
    }),
    waterBond: new THREE.MeshStandardMaterial({
      color: "#f7faff",
      emissive: "#1a3550",
      roughness: 0.3
    })
  };
}
