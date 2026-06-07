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

export type PeriodicTableElement = {
  symbol: ElementSymbol | string;
  name: string;
  atomicNumber: number;
  group: number;
  period: number;
  enabled: boolean;
};

const enabledSymbols = new Set<string>(Object.keys(elements));

function tableElement(
  atomicNumber: number,
  symbol: string,
  name: string,
  group: number,
  period: number
): PeriodicTableElement {
  return {
    atomicNumber,
    symbol,
    name,
    group,
    period,
    enabled: enabledSymbols.has(symbol)
  };
}

export const periodicTablePreview: PeriodicTableElement[] = [
  tableElement(1, "H", "Hydrogen", 1, 1),
  tableElement(2, "He", "Helium", 18, 1),
  tableElement(3, "Li", "Lithium", 1, 2),
  tableElement(4, "Be", "Beryllium", 2, 2),
  tableElement(5, "B", "Boron", 13, 2),
  tableElement(6, "C", "Carbon", 14, 2),
  tableElement(7, "N", "Nitrogen", 15, 2),
  tableElement(8, "O", "Oxygen", 16, 2),
  tableElement(9, "F", "Fluorine", 17, 2),
  tableElement(10, "Ne", "Neon", 18, 2),
  tableElement(11, "Na", "Sodium", 1, 3),
  tableElement(12, "Mg", "Magnesium", 2, 3),
  tableElement(13, "Al", "Aluminum", 13, 3),
  tableElement(14, "Si", "Silicon", 14, 3),
  tableElement(15, "P", "Phosphorus", 15, 3),
  tableElement(16, "S", "Sulfur", 16, 3),
  tableElement(17, "Cl", "Chlorine", 17, 3),
  tableElement(18, "Ar", "Argon", 18, 3),
  tableElement(19, "K", "Potassium", 1, 4),
  tableElement(20, "Ca", "Calcium", 2, 4),
  tableElement(21, "Sc", "Scandium", 3, 4),
  tableElement(22, "Ti", "Titanium", 4, 4),
  tableElement(23, "V", "Vanadium", 5, 4),
  tableElement(24, "Cr", "Chromium", 6, 4),
  tableElement(25, "Mn", "Manganese", 7, 4),
  tableElement(26, "Fe", "Iron", 8, 4),
  tableElement(27, "Co", "Cobalt", 9, 4),
  tableElement(28, "Ni", "Nickel", 10, 4),
  tableElement(29, "Cu", "Copper", 11, 4),
  tableElement(30, "Zn", "Zinc", 12, 4),
  tableElement(31, "Ga", "Gallium", 13, 4),
  tableElement(32, "Ge", "Germanium", 14, 4),
  tableElement(33, "As", "Arsenic", 15, 4),
  tableElement(34, "Se", "Selenium", 16, 4),
  tableElement(35, "Br", "Bromine", 17, 4),
  tableElement(36, "Kr", "Krypton", 18, 4),
  tableElement(37, "Rb", "Rubidium", 1, 5),
  tableElement(38, "Sr", "Strontium", 2, 5),
  tableElement(39, "Y", "Yttrium", 3, 5),
  tableElement(40, "Zr", "Zirconium", 4, 5),
  tableElement(41, "Nb", "Niobium", 5, 5),
  tableElement(42, "Mo", "Molybdenum", 6, 5),
  tableElement(43, "Tc", "Technetium", 7, 5),
  tableElement(44, "Ru", "Ruthenium", 8, 5),
  tableElement(45, "Rh", "Rhodium", 9, 5),
  tableElement(46, "Pd", "Palladium", 10, 5),
  tableElement(47, "Ag", "Silver", 11, 5),
  tableElement(48, "Cd", "Cadmium", 12, 5),
  tableElement(49, "In", "Indium", 13, 5),
  tableElement(50, "Sn", "Tin", 14, 5),
  tableElement(51, "Sb", "Antimony", 15, 5),
  tableElement(52, "Te", "Tellurium", 16, 5),
  tableElement(53, "I", "Iodine", 17, 5),
  tableElement(54, "Xe", "Xenon", 18, 5),
  tableElement(55, "Cs", "Cesium", 1, 6),
  tableElement(56, "Ba", "Barium", 2, 6),
  tableElement(72, "Hf", "Hafnium", 4, 6),
  tableElement(73, "Ta", "Tantalum", 5, 6),
  tableElement(74, "W", "Tungsten", 6, 6),
  tableElement(75, "Re", "Rhenium", 7, 6),
  tableElement(76, "Os", "Osmium", 8, 6),
  tableElement(77, "Ir", "Iridium", 9, 6),
  tableElement(78, "Pt", "Platinum", 10, 6),
  tableElement(79, "Au", "Gold", 11, 6),
  tableElement(80, "Hg", "Mercury", 12, 6),
  tableElement(81, "Tl", "Thallium", 13, 6),
  tableElement(82, "Pb", "Lead", 14, 6),
  tableElement(83, "Bi", "Bismuth", 15, 6),
  tableElement(84, "Po", "Polonium", 16, 6),
  tableElement(85, "At", "Astatine", 17, 6),
  tableElement(86, "Rn", "Radon", 18, 6),
  tableElement(57, "La", "Lanthanum", 3, 8),
  tableElement(58, "Ce", "Cerium", 4, 8),
  tableElement(59, "Pr", "Praseodymium", 5, 8),
  tableElement(60, "Nd", "Neodymium", 6, 8),
  tableElement(61, "Pm", "Promethium", 7, 8),
  tableElement(62, "Sm", "Samarium", 8, 8),
  tableElement(63, "Eu", "Europium", 9, 8),
  tableElement(64, "Gd", "Gadolinium", 10, 8),
  tableElement(65, "Tb", "Terbium", 11, 8),
  tableElement(66, "Dy", "Dysprosium", 12, 8),
  tableElement(67, "Ho", "Holmium", 13, 8),
  tableElement(68, "Er", "Erbium", 14, 8),
  tableElement(69, "Tm", "Thulium", 15, 8),
  tableElement(70, "Yb", "Ytterbium", 16, 8),
  tableElement(71, "Lu", "Lutetium", 17, 8),
  tableElement(87, "Fr", "Francium", 1, 7),
  tableElement(88, "Ra", "Radium", 2, 7),
  tableElement(104, "Rf", "Rutherfordium", 4, 7),
  tableElement(105, "Db", "Dubnium", 5, 7),
  tableElement(106, "Sg", "Seaborgium", 6, 7),
  tableElement(107, "Bh", "Bohrium", 7, 7),
  tableElement(108, "Hs", "Hassium", 8, 7),
  tableElement(109, "Mt", "Meitnerium", 9, 7),
  tableElement(110, "Ds", "Darmstadtium", 10, 7),
  tableElement(111, "Rg", "Roentgenium", 11, 7),
  tableElement(112, "Cn", "Copernicium", 12, 7),
  tableElement(113, "Nh", "Nihonium", 13, 7),
  tableElement(114, "Fl", "Flerovium", 14, 7),
  tableElement(115, "Mc", "Moscovium", 15, 7),
  tableElement(116, "Lv", "Livermorium", 16, 7),
  tableElement(117, "Ts", "Tennessine", 17, 7),
  tableElement(118, "Og", "Oganesson", 18, 7),
  tableElement(89, "Ac", "Actinium", 3, 9),
  tableElement(90, "Th", "Thorium", 4, 9),
  tableElement(91, "Pa", "Protactinium", 5, 9),
  tableElement(92, "U", "Uranium", 6, 9),
  tableElement(93, "Np", "Neptunium", 7, 9),
  tableElement(94, "Pu", "Plutonium", 8, 9),
  tableElement(95, "Am", "Americium", 9, 9),
  tableElement(96, "Cm", "Curium", 10, 9),
  tableElement(97, "Bk", "Berkelium", 11, 9),
  tableElement(98, "Cf", "Californium", 12, 9),
  tableElement(99, "Es", "Einsteinium", 13, 9),
  tableElement(100, "Fm", "Fermium", 14, 9),
  tableElement(101, "Md", "Mendelevium", 15, 9),
  tableElement(102, "No", "Nobelium", 16, 9),
  tableElement(103, "Lr", "Lawrencium", 17, 9)
];

export function getElement(symbol: ElementSymbol): ElementModel {
  return elements[symbol];
}
