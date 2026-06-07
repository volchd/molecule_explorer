export type ElementSymbol = "H" | "C" | "O";

export type ElementModel = {
  symbol: ElementSymbol;
  name: string;
  atomicNumber: number;
  protons: number;
  neutrons: number;
  shells: number[];
  state: "gas" | "solid";
  accent: string;
  facts: string[];
  reactions: Array<{
    id: "water";
    label: string;
    equation: string;
    result: string;
  }>;
};

export const elements: Record<ElementSymbol, ElementModel> = {
  H: {
    symbol: "H",
    name: "Hydrogen",
    atomicNumber: 1,
    protons: 1,
    neutrons: 0,
    shells: [1],
    state: "gas",
    accent: "#f2c94c",
    facts: ["Hydrogen is the lightest element.", "It helps make water with Oxygen."],
    reactions: []
  },
  C: {
    symbol: "C",
    name: "Carbon",
    atomicNumber: 6,
    protons: 6,
    neutrons: 6,
    shells: [2, 4],
    state: "solid",
    accent: "#5f6b7a",
    facts: ["Carbon is in every living thing.", "Diamond and graphite are both Carbon."],
    reactions: []
  },
  O: {
    symbol: "O",
    name: "Oxygen",
    atomicNumber: 8,
    protons: 8,
    neutrons: 8,
    shells: [2, 6],
    state: "gas",
    accent: "#39a0ff",
    facts: [
      "You breathe Oxygen every minute.",
      "Oxygen helps fire burn.",
      "Two Hydrogen atoms and one Oxygen atom can make water.",
      "Oxygen is usually found as O2 in the air."
    ],
    reactions: [
      {
        id: "water",
        label: "Make water",
        equation: "2H2 + O2 -> 2H2O",
        result: "Hydrogen and Oxygen can combine to make water."
      }
    ]
  }
};

export const periodicTablePreview: Array<{
  symbol: ElementSymbol | string;
  name: string;
  enabled: boolean;
}> = [
  { symbol: "H", name: "Hydrogen", enabled: true },
  { symbol: "He", name: "Helium", enabled: false },
  { symbol: "Li", name: "Lithium", enabled: false },
  { symbol: "Be", name: "Beryllium", enabled: false },
  { symbol: "B", name: "Boron", enabled: false },
  { symbol: "C", name: "Carbon", enabled: true },
  { symbol: "N", name: "Nitrogen", enabled: false },
  { symbol: "O", name: "Oxygen", enabled: true },
  { symbol: "F", name: "Fluorine", enabled: false },
  { symbol: "Ne", name: "Neon", enabled: false }
];

export function getElement(symbol: ElementSymbol): ElementModel {
  return elements[symbol];
}
