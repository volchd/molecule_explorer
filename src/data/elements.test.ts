import { describe, expect, it } from "vitest";
import { getElement, periodicTablePreview } from "./elements";

describe("element data", () => {
  it("models Oxygen with the correct teaching counts", () => {
    const oxygen = getElement("O");

    expect(oxygen.protons).toBe(8);
    expect(oxygen.neutrons).toBe(8);
    expect(oxygen.shells).toEqual([2, 6]);
    expect(oxygen.shells.reduce((total, count) => total + count, 0)).toBe(8);
  });

  it("shows the full periodic table while enabling only modeled atoms", () => {
    const enabledSymbols = periodicTablePreview
      .filter((element) => element.enabled)
      .map((element) => element.symbol);

    expect(enabledSymbols).toEqual(["H", "C", "O"]);
    expect(periodicTablePreview).toHaveLength(118);
    expect(periodicTablePreview[periodicTablePreview.length - 1]).toMatchObject({
      atomicNumber: 103,
      symbol: "Lr",
      name: "Lawrencium"
    });
    expect(periodicTablePreview.some((element) => element.symbol === "Og")).toBe(true);
  });
});
