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

  it("keeps the first slice narrow while showing future table breadth", () => {
    const enabledSymbols = periodicTablePreview
      .filter((element) => element.enabled)
      .map((element) => element.symbol);

    expect(enabledSymbols).toEqual(["H", "C", "O"]);
    expect(periodicTablePreview.some((element) => !element.enabled)).toBe(true);
  });
});
