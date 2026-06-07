import { describe, expect, it } from "vitest";
import { elements, getElement, periodicTablePreview } from "./elements";

describe("element data", () => {
  it("models Oxygen with the correct teaching counts", () => {
    const oxygen = getElement("O");

    expect(oxygen.protons).toBe(8);
    expect(oxygen.neutrons).toBe(8);
    expect(oxygen.shells).toEqual([2, 6]);
    expect(oxygen.shells.reduce((total, count) => total + count, 0)).toBe(8);
  });

  it("models every periodic table element for atom visualization", () => {
    const modeledSymbols = Object.keys(elements);

    expect(modeledSymbols).toHaveLength(118);
    expect(periodicTablePreview).toHaveLength(118);
    expect(periodicTablePreview.every((element) => element.enabled)).toBe(true);
    expect(periodicTablePreview[periodicTablePreview.length - 1]).toMatchObject({
      atomicNumber: 103,
      symbol: "Lr",
      name: "Lawrencium",
      category: "actinide"
    });
    expect(periodicTablePreview.some((element) => element.symbol === "Og")).toBe(true);
    expect(periodicTablePreview.find((element) => element.symbol === "O")?.category).toBe(
      "reactive-nonmetal"
    );
  });

  it("keeps visualization particle counts internally consistent", () => {
    for (const element of Object.values(elements)) {
      expect(element.protons).toBe(element.atomicNumber);
      expect(element.neutrons).toBeGreaterThanOrEqual(0);
      expect(element.shells.reduce((total, count) => total + count, 0)).toBe(
        element.atomicNumber
      );
      expect(element.accent).toMatch(/^#[0-9a-f]{6}$/i);
      expect(element.facts.length).toBeGreaterThanOrEqual(3);
      expect(element.facts.length).toBeLessThanOrEqual(4);
    }
  });
});
