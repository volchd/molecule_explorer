import * as THREE from "three";
import type { ElementModel } from "../../data/elements";
import type { AtomMaterialSet } from "../atomMaterials";

export type WaterReaction = {
  group: THREE.Group;
  animate(time: number): void;
};

export function createWaterReaction(
  element: ElementModel,
  materials: AtomMaterialSet
): WaterReaction | undefined {
  if (!element.reactions.some((reaction) => reaction.id === "water")) return undefined;

  const group = new THREE.Group();
  group.visible = false;

  const centerAtom = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 32), materials.electron);
  centerAtom.position.set(0, -2.2, 0);
  group.add(centerAtom);

  const hydrogenGeometry = new THREE.SphereGeometry(0.16, 24, 24);
  const leftHydrogen = new THREE.Mesh(hydrogenGeometry, materials.hydrogen);
  const rightHydrogen = new THREE.Mesh(hydrogenGeometry, materials.hydrogen);
  group.add(leftHydrogen, rightHydrogen);

  const bondGeometry = new THREE.CylinderGeometry(0.025, 0.025, 0.7, 16);
  const leftBond = new THREE.Mesh(bondGeometry, materials.waterBond);
  const rightBond = new THREE.Mesh(bondGeometry, materials.waterBond);
  group.add(leftBond, rightBond);

  return {
    group,
    animate(time: number) {
      const progress = Math.min(time / 1.8, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      leftHydrogen.position.set(
        -2.3 + eased * 1.65,
        -2.2 + Math.sin(progress * Math.PI) * 0.35,
        0
      );
      rightHydrogen.position.set(
        2.3 - eased * 1.65,
        -2.2 + Math.sin(progress * Math.PI) * 0.35,
        0
      );

      leftBond.position.set(-0.34, -2.2, 0);
      rightBond.position.set(0.34, -2.2, 0);
      leftBond.rotation.z = -0.95;
      rightBond.rotation.z = 0.95;
      leftBond.visible = progress > 0.55;
      rightBond.visible = progress > 0.55;
    }
  };
}
