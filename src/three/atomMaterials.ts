import * as THREE from "three";

export function createAtomMaterials() {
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
      color: "#66e2ff",
      emissive: "#0e5e76",
      roughness: 0.25,
      metalness: 0.1
    }),
    shell: new THREE.MeshBasicMaterial({
      color: "#7fc8ff",
      transparent: true,
      opacity: 0.24
    }),
    orbital: new THREE.PointsMaterial({
      color: "#9fe6ff",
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
