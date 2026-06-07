import { describe, expect, it } from "vitest";
import { ATOM_COLORS, createAtomMaterials } from "./atomMaterials";

describe("createAtomMaterials", () => {
  it("keeps electron colors consistent across element accents", () => {
    const hydrogenMaterials = createAtomMaterials("#f2c94c");
    const carbonMaterials = createAtomMaterials("#5f6b7a");
    const oxygenMaterials = createAtomMaterials("#39a0ff");
    const expectedElectronHex = ATOM_COLORS.electron.replace("#", "");

    expect(hydrogenMaterials.electron.color.getHexString()).toBe(expectedElectronHex);
    expect(carbonMaterials.electron.color.getHexString()).toBe(expectedElectronHex);
    expect(oxygenMaterials.electron.color.getHexString()).toBe(expectedElectronHex);
    expect(oxygenMaterials.orbital.color.getHexString()).toBe(expectedElectronHex);
  });
});
