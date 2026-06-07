export type ElementCategory =
  | "alkali-metal"
  | "alkaline-earth-metal"
  | "transition-metal"
  | "post-transition-metal"
  | "metalloid"
  | "reactive-nonmetal"
  | "noble-gas"
  | "lanthanide"
  | "actinide"
  | "unknown";

type ElementState = "solid" | "liquid" | "gas" | "unknown";

type ElementDefinition = {
  atomicNumber: number;
  symbol: string;
  name: string;
  group: number;
  period: number;
  massNumber: number;
  shells: readonly number[];
  state: ElementState;
  category: ElementCategory;
};

const elementDefinitions = [
  { atomicNumber: 1, symbol: "H", name: "Hydrogen", group: 1, period: 1, massNumber: 1, shells: [1], state: "gas", category: "reactive-nonmetal" },
  { atomicNumber: 2, symbol: "He", name: "Helium", group: 18, period: 1, massNumber: 4, shells: [2], state: "gas", category: "noble-gas" },
  { atomicNumber: 3, symbol: "Li", name: "Lithium", group: 1, period: 2, massNumber: 7, shells: [2, 1], state: "solid", category: "alkali-metal" },
  { atomicNumber: 4, symbol: "Be", name: "Beryllium", group: 2, period: 2, massNumber: 9, shells: [2, 2], state: "solid", category: "alkaline-earth-metal" },
  { atomicNumber: 5, symbol: "B", name: "Boron", group: 13, period: 2, massNumber: 11, shells: [2, 3], state: "solid", category: "metalloid" },
  { atomicNumber: 6, symbol: "C", name: "Carbon", group: 14, period: 2, massNumber: 12, shells: [2, 4], state: "solid", category: "reactive-nonmetal" },
  { atomicNumber: 7, symbol: "N", name: "Nitrogen", group: 15, period: 2, massNumber: 14, shells: [2, 5], state: "gas", category: "reactive-nonmetal" },
  { atomicNumber: 8, symbol: "O", name: "Oxygen", group: 16, period: 2, massNumber: 16, shells: [2, 6], state: "gas", category: "reactive-nonmetal" },
  { atomicNumber: 9, symbol: "F", name: "Fluorine", group: 17, period: 2, massNumber: 19, shells: [2, 7], state: "gas", category: "reactive-nonmetal" },
  { atomicNumber: 10, symbol: "Ne", name: "Neon", group: 18, period: 2, massNumber: 20, shells: [2, 8], state: "gas", category: "noble-gas" },
  { atomicNumber: 11, symbol: "Na", name: "Sodium", group: 1, period: 3, massNumber: 23, shells: [2, 8, 1], state: "solid", category: "alkali-metal" },
  { atomicNumber: 12, symbol: "Mg", name: "Magnesium", group: 2, period: 3, massNumber: 24, shells: [2, 8, 2], state: "solid", category: "alkaline-earth-metal" },
  { atomicNumber: 13, symbol: "Al", name: "Aluminum", group: 13, period: 3, massNumber: 27, shells: [2, 8, 3], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 14, symbol: "Si", name: "Silicon", group: 14, period: 3, massNumber: 28, shells: [2, 8, 4], state: "solid", category: "metalloid" },
  { atomicNumber: 15, symbol: "P", name: "Phosphorus", group: 15, period: 3, massNumber: 31, shells: [2, 8, 5], state: "solid", category: "reactive-nonmetal" },
  { atomicNumber: 16, symbol: "S", name: "Sulfur", group: 16, period: 3, massNumber: 32, shells: [2, 8, 6], state: "solid", category: "reactive-nonmetal" },
  { atomicNumber: 17, symbol: "Cl", name: "Chlorine", group: 17, period: 3, massNumber: 35, shells: [2, 8, 7], state: "gas", category: "reactive-nonmetal" },
  { atomicNumber: 18, symbol: "Ar", name: "Argon", group: 18, period: 3, massNumber: 40, shells: [2, 8, 8], state: "gas", category: "noble-gas" },
  { atomicNumber: 19, symbol: "K", name: "Potassium", group: 1, period: 4, massNumber: 39, shells: [2, 8, 8, 1], state: "solid", category: "alkali-metal" },
  { atomicNumber: 20, symbol: "Ca", name: "Calcium", group: 2, period: 4, massNumber: 40, shells: [2, 8, 8, 2], state: "solid", category: "alkaline-earth-metal" },
  { atomicNumber: 21, symbol: "Sc", name: "Scandium", group: 3, period: 4, massNumber: 45, shells: [2, 8, 9, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 22, symbol: "Ti", name: "Titanium", group: 4, period: 4, massNumber: 48, shells: [2, 8, 10, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 23, symbol: "V", name: "Vanadium", group: 5, period: 4, massNumber: 51, shells: [2, 8, 11, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 24, symbol: "Cr", name: "Chromium", group: 6, period: 4, massNumber: 52, shells: [2, 8, 13, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 25, symbol: "Mn", name: "Manganese", group: 7, period: 4, massNumber: 55, shells: [2, 8, 13, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 26, symbol: "Fe", name: "Iron", group: 8, period: 4, massNumber: 56, shells: [2, 8, 14, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 27, symbol: "Co", name: "Cobalt", group: 9, period: 4, massNumber: 59, shells: [2, 8, 15, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 28, symbol: "Ni", name: "Nickel", group: 10, period: 4, massNumber: 58, shells: [2, 8, 16, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 29, symbol: "Cu", name: "Copper", group: 11, period: 4, massNumber: 63, shells: [2, 8, 18, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 30, symbol: "Zn", name: "Zinc", group: 12, period: 4, massNumber: 64, shells: [2, 8, 18, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 31, symbol: "Ga", name: "Gallium", group: 13, period: 4, massNumber: 69, shells: [2, 8, 18, 3], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 32, symbol: "Ge", name: "Germanium", group: 14, period: 4, massNumber: 74, shells: [2, 8, 18, 4], state: "solid", category: "metalloid" },
  { atomicNumber: 33, symbol: "As", name: "Arsenic", group: 15, period: 4, massNumber: 75, shells: [2, 8, 18, 5], state: "solid", category: "metalloid" },
  { atomicNumber: 34, symbol: "Se", name: "Selenium", group: 16, period: 4, massNumber: 80, shells: [2, 8, 18, 6], state: "solid", category: "reactive-nonmetal" },
  { atomicNumber: 35, symbol: "Br", name: "Bromine", group: 17, period: 4, massNumber: 79, shells: [2, 8, 18, 7], state: "liquid", category: "reactive-nonmetal" },
  { atomicNumber: 36, symbol: "Kr", name: "Krypton", group: 18, period: 4, massNumber: 84, shells: [2, 8, 18, 8], state: "gas", category: "noble-gas" },
  { atomicNumber: 37, symbol: "Rb", name: "Rubidium", group: 1, period: 5, massNumber: 85, shells: [2, 8, 18, 8, 1], state: "solid", category: "alkali-metal" },
  { atomicNumber: 38, symbol: "Sr", name: "Strontium", group: 2, period: 5, massNumber: 88, shells: [2, 8, 18, 8, 2], state: "solid", category: "alkaline-earth-metal" },
  { atomicNumber: 39, symbol: "Y", name: "Yttrium", group: 3, period: 5, massNumber: 89, shells: [2, 8, 18, 9, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 40, symbol: "Zr", name: "Zirconium", group: 4, period: 5, massNumber: 90, shells: [2, 8, 18, 10, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 41, symbol: "Nb", name: "Niobium", group: 5, period: 5, massNumber: 93, shells: [2, 8, 18, 12, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 42, symbol: "Mo", name: "Molybdenum", group: 6, period: 5, massNumber: 98, shells: [2, 8, 18, 13, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 43, symbol: "Tc", name: "Technetium", group: 7, period: 5, massNumber: 98, shells: [2, 8, 18, 13, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 44, symbol: "Ru", name: "Ruthenium", group: 8, period: 5, massNumber: 102, shells: [2, 8, 18, 15, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 45, symbol: "Rh", name: "Rhodium", group: 9, period: 5, massNumber: 103, shells: [2, 8, 18, 16, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 46, symbol: "Pd", name: "Palladium", group: 10, period: 5, massNumber: 106, shells: [2, 8, 18, 18], state: "solid", category: "transition-metal" },
  { atomicNumber: 47, symbol: "Ag", name: "Silver", group: 11, period: 5, massNumber: 107, shells: [2, 8, 18, 18, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 48, symbol: "Cd", name: "Cadmium", group: 12, period: 5, massNumber: 114, shells: [2, 8, 18, 18, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 49, symbol: "In", name: "Indium", group: 13, period: 5, massNumber: 115, shells: [2, 8, 18, 18, 3], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 50, symbol: "Sn", name: "Tin", group: 14, period: 5, massNumber: 120, shells: [2, 8, 18, 18, 4], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 51, symbol: "Sb", name: "Antimony", group: 15, period: 5, massNumber: 121, shells: [2, 8, 18, 18, 5], state: "solid", category: "metalloid" },
  { atomicNumber: 52, symbol: "Te", name: "Tellurium", group: 16, period: 5, massNumber: 130, shells: [2, 8, 18, 18, 6], state: "solid", category: "metalloid" },
  { atomicNumber: 53, symbol: "I", name: "Iodine", group: 17, period: 5, massNumber: 127, shells: [2, 8, 18, 18, 7], state: "solid", category: "reactive-nonmetal" },
  { atomicNumber: 54, symbol: "Xe", name: "Xenon", group: 18, period: 5, massNumber: 132, shells: [2, 8, 18, 18, 8], state: "gas", category: "noble-gas" },
  { atomicNumber: 55, symbol: "Cs", name: "Cesium", group: 1, period: 6, massNumber: 133, shells: [2, 8, 18, 18, 8, 1], state: "solid", category: "alkali-metal" },
  { atomicNumber: 56, symbol: "Ba", name: "Barium", group: 2, period: 6, massNumber: 138, shells: [2, 8, 18, 18, 8, 2], state: "solid", category: "alkaline-earth-metal" },
  { atomicNumber: 72, symbol: "Hf", name: "Hafnium", group: 4, period: 6, massNumber: 180, shells: [2, 8, 18, 32, 10, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 73, symbol: "Ta", name: "Tantalum", group: 5, period: 6, massNumber: 181, shells: [2, 8, 18, 32, 11, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 74, symbol: "W", name: "Tungsten", group: 6, period: 6, massNumber: 184, shells: [2, 8, 18, 32, 12, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 75, symbol: "Re", name: "Rhenium", group: 7, period: 6, massNumber: 187, shells: [2, 8, 18, 32, 13, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 76, symbol: "Os", name: "Osmium", group: 8, period: 6, massNumber: 192, shells: [2, 8, 18, 32, 14, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 77, symbol: "Ir", name: "Iridium", group: 9, period: 6, massNumber: 193, shells: [2, 8, 18, 32, 15, 2], state: "solid", category: "transition-metal" },
  { atomicNumber: 78, symbol: "Pt", name: "Platinum", group: 10, period: 6, massNumber: 195, shells: [2, 8, 18, 32, 17, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 79, symbol: "Au", name: "Gold", group: 11, period: 6, massNumber: 197, shells: [2, 8, 18, 32, 18, 1], state: "solid", category: "transition-metal" },
  { atomicNumber: 80, symbol: "Hg", name: "Mercury", group: 12, period: 6, massNumber: 202, shells: [2, 8, 18, 32, 18, 2], state: "liquid", category: "transition-metal" },
  { atomicNumber: 81, symbol: "Tl", name: "Thallium", group: 13, period: 6, massNumber: 205, shells: [2, 8, 18, 32, 18, 3], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 82, symbol: "Pb", name: "Lead", group: 14, period: 6, massNumber: 208, shells: [2, 8, 18, 32, 18, 4], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 83, symbol: "Bi", name: "Bismuth", group: 15, period: 6, massNumber: 209, shells: [2, 8, 18, 32, 18, 5], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 84, symbol: "Po", name: "Polonium", group: 16, period: 6, massNumber: 209, shells: [2, 8, 18, 32, 18, 6], state: "solid", category: "post-transition-metal" },
  { atomicNumber: 85, symbol: "At", name: "Astatine", group: 17, period: 6, massNumber: 210, shells: [2, 8, 18, 32, 18, 7], state: "solid", category: "metalloid" },
  { atomicNumber: 86, symbol: "Rn", name: "Radon", group: 18, period: 6, massNumber: 222, shells: [2, 8, 18, 32, 18, 8], state: "gas", category: "noble-gas" },
  { atomicNumber: 57, symbol: "La", name: "Lanthanum", group: 3, period: 8, massNumber: 139, shells: [2, 8, 18, 18, 9, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 58, symbol: "Ce", name: "Cerium", group: 4, period: 8, massNumber: 140, shells: [2, 8, 18, 19, 9, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 59, symbol: "Pr", name: "Praseodymium", group: 5, period: 8, massNumber: 141, shells: [2, 8, 18, 21, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 60, symbol: "Nd", name: "Neodymium", group: 6, period: 8, massNumber: 142, shells: [2, 8, 18, 22, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 61, symbol: "Pm", name: "Promethium", group: 7, period: 8, massNumber: 145, shells: [2, 8, 18, 23, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 62, symbol: "Sm", name: "Samarium", group: 8, period: 8, massNumber: 152, shells: [2, 8, 18, 24, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 63, symbol: "Eu", name: "Europium", group: 9, period: 8, massNumber: 153, shells: [2, 8, 18, 25, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 64, symbol: "Gd", name: "Gadolinium", group: 10, period: 8, massNumber: 158, shells: [2, 8, 18, 25, 9, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 65, symbol: "Tb", name: "Terbium", group: 11, period: 8, massNumber: 159, shells: [2, 8, 18, 27, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 66, symbol: "Dy", name: "Dysprosium", group: 12, period: 8, massNumber: 164, shells: [2, 8, 18, 28, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 67, symbol: "Ho", name: "Holmium", group: 13, period: 8, massNumber: 165, shells: [2, 8, 18, 29, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 68, symbol: "Er", name: "Erbium", group: 14, period: 8, massNumber: 166, shells: [2, 8, 18, 30, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 69, symbol: "Tm", name: "Thulium", group: 15, period: 8, massNumber: 169, shells: [2, 8, 18, 31, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 70, symbol: "Yb", name: "Ytterbium", group: 16, period: 8, massNumber: 174, shells: [2, 8, 18, 32, 8, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 71, symbol: "Lu", name: "Lutetium", group: 17, period: 8, massNumber: 175, shells: [2, 8, 18, 32, 9, 2], state: "solid", category: "lanthanide" },
  { atomicNumber: 87, symbol: "Fr", name: "Francium", group: 1, period: 7, massNumber: 223, shells: [2, 8, 18, 32, 18, 8, 1], state: "solid", category: "alkali-metal" },
  { atomicNumber: 88, symbol: "Ra", name: "Radium", group: 2, period: 7, massNumber: 226, shells: [2, 8, 18, 32, 18, 8, 2], state: "solid", category: "alkaline-earth-metal" },
  { atomicNumber: 104, symbol: "Rf", name: "Rutherfordium", group: 4, period: 7, massNumber: 267, shells: [2, 8, 18, 32, 32, 10, 2], state: "unknown", category: "transition-metal" },
  { atomicNumber: 105, symbol: "Db", name: "Dubnium", group: 5, period: 7, massNumber: 268, shells: [2, 8, 18, 32, 32, 11, 2], state: "unknown", category: "transition-metal" },
  { atomicNumber: 106, symbol: "Sg", name: "Seaborgium", group: 6, period: 7, massNumber: 269, shells: [2, 8, 18, 32, 32, 12, 2], state: "unknown", category: "transition-metal" },
  { atomicNumber: 107, symbol: "Bh", name: "Bohrium", group: 7, period: 7, massNumber: 270, shells: [2, 8, 18, 32, 32, 13, 2], state: "unknown", category: "transition-metal" },
  { atomicNumber: 108, symbol: "Hs", name: "Hassium", group: 8, period: 7, massNumber: 277, shells: [2, 8, 18, 32, 32, 14, 2], state: "unknown", category: "transition-metal" },
  { atomicNumber: 109, symbol: "Mt", name: "Meitnerium", group: 9, period: 7, massNumber: 278, shells: [2, 8, 18, 32, 32, 15, 2], state: "unknown", category: "unknown" },
  { atomicNumber: 110, symbol: "Ds", name: "Darmstadtium", group: 10, period: 7, massNumber: 281, shells: [2, 8, 18, 32, 32, 16, 2], state: "unknown", category: "unknown" },
  { atomicNumber: 111, symbol: "Rg", name: "Roentgenium", group: 11, period: 7, massNumber: 282, shells: [2, 8, 18, 32, 32, 17, 2], state: "unknown", category: "unknown" },
  { atomicNumber: 112, symbol: "Cn", name: "Copernicium", group: 12, period: 7, massNumber: 285, shells: [2, 8, 18, 32, 32, 18, 2], state: "unknown", category: "transition-metal" },
  { atomicNumber: 113, symbol: "Nh", name: "Nihonium", group: 13, period: 7, massNumber: 286, shells: [2, 8, 18, 32, 32, 18, 3], state: "unknown", category: "unknown" },
  { atomicNumber: 114, symbol: "Fl", name: "Flerovium", group: 14, period: 7, massNumber: 289, shells: [2, 8, 18, 32, 32, 18, 4], state: "unknown", category: "unknown" },
  { atomicNumber: 115, symbol: "Mc", name: "Moscovium", group: 15, period: 7, massNumber: 290, shells: [2, 8, 18, 32, 32, 18, 5], state: "unknown", category: "unknown" },
  { atomicNumber: 116, symbol: "Lv", name: "Livermorium", group: 16, period: 7, massNumber: 293, shells: [2, 8, 18, 32, 32, 18, 6], state: "unknown", category: "unknown" },
  { atomicNumber: 117, symbol: "Ts", name: "Tennessine", group: 17, period: 7, massNumber: 294, shells: [2, 8, 18, 32, 32, 18, 7], state: "unknown", category: "unknown" },
  { atomicNumber: 118, symbol: "Og", name: "Oganesson", group: 18, period: 7, massNumber: 294, shells: [2, 8, 18, 32, 32, 18, 8], state: "unknown", category: "unknown" },
  { atomicNumber: 89, symbol: "Ac", name: "Actinium", group: 3, period: 9, massNumber: 227, shells: [2, 8, 18, 32, 18, 9, 2], state: "solid", category: "actinide" },
  { atomicNumber: 90, symbol: "Th", name: "Thorium", group: 4, period: 9, massNumber: 232, shells: [2, 8, 18, 32, 18, 10, 2], state: "solid", category: "actinide" },
  { atomicNumber: 91, symbol: "Pa", name: "Protactinium", group: 5, period: 9, massNumber: 231, shells: [2, 8, 18, 32, 20, 9, 2], state: "solid", category: "actinide" },
  { atomicNumber: 92, symbol: "U", name: "Uranium", group: 6, period: 9, massNumber: 238, shells: [2, 8, 18, 32, 21, 9, 2], state: "solid", category: "actinide" },
  { atomicNumber: 93, symbol: "Np", name: "Neptunium", group: 7, period: 9, massNumber: 237, shells: [2, 8, 18, 32, 22, 9, 2], state: "solid", category: "actinide" },
  { atomicNumber: 94, symbol: "Pu", name: "Plutonium", group: 8, period: 9, massNumber: 244, shells: [2, 8, 18, 32, 24, 8, 2], state: "solid", category: "actinide" },
  { atomicNumber: 95, symbol: "Am", name: "Americium", group: 9, period: 9, massNumber: 243, shells: [2, 8, 18, 32, 25, 8, 2], state: "solid", category: "actinide" },
  { atomicNumber: 96, symbol: "Cm", name: "Curium", group: 10, period: 9, massNumber: 247, shells: [2, 8, 18, 32, 25, 9, 2], state: "solid", category: "actinide" },
  { atomicNumber: 97, symbol: "Bk", name: "Berkelium", group: 11, period: 9, massNumber: 247, shells: [2, 8, 18, 32, 27, 8, 2], state: "solid", category: "actinide" },
  { atomicNumber: 98, symbol: "Cf", name: "Californium", group: 12, period: 9, massNumber: 251, shells: [2, 8, 18, 32, 28, 8, 2], state: "solid", category: "actinide" },
  { atomicNumber: 99, symbol: "Es", name: "Einsteinium", group: 13, period: 9, massNumber: 252, shells: [2, 8, 18, 32, 29, 8, 2], state: "solid", category: "actinide" },
  { atomicNumber: 100, symbol: "Fm", name: "Fermium", group: 14, period: 9, massNumber: 257, shells: [2, 8, 18, 32, 30, 8, 2], state: "unknown", category: "actinide" },
  { atomicNumber: 101, symbol: "Md", name: "Mendelevium", group: 15, period: 9, massNumber: 258, shells: [2, 8, 18, 32, 31, 8, 2], state: "unknown", category: "actinide" },
  { atomicNumber: 102, symbol: "No", name: "Nobelium", group: 16, period: 9, massNumber: 259, shells: [2, 8, 18, 32, 32, 8, 2], state: "unknown", category: "actinide" },
  { atomicNumber: 103, symbol: "Lr", name: "Lawrencium", group: 17, period: 9, massNumber: 266, shells: [2, 8, 18, 32, 32, 8, 3], state: "unknown", category: "actinide" }
] as const satisfies readonly ElementDefinition[];

export type ElementSymbol = (typeof elementDefinitions)[number]["symbol"];

export type ElementModel = {
  symbol: ElementSymbol;
  name: string;
  atomicNumber: number;
  protons: number;
  neutrons: number;
  shells: number[];
  state: ElementState;
  category: ElementCategory;
  accent: string;
  facts: string[];
  reactions: Array<{
    id: "water";
    label: string;
    equation: string;
    result: string;
  }>;
};

export type PeriodicTableElement = {
  symbol: ElementSymbol;
  name: string;
  atomicNumber: number;
  group: number;
  period: number;
  category: ElementCategory;
  enabled: boolean;
};

const categoryAccents: Record<ElementCategory, string> = {
  "alkali-metal": "#d95f43",
  "alkaline-earth-metal": "#d9952f",
  "transition-metal": "#3977b8",
  "post-transition-metal": "#5d8b70",
  metalloid: "#7b6cc9",
  "reactive-nonmetal": "#2b9c8f",
  "noble-gas": "#8a63b0",
  lanthanide: "#b66b47",
  actinide: "#9c4f6f",
  unknown: "#687386"
};

export const elementCategoryOrder: ElementCategory[] = [
  "alkali-metal",
  "alkaline-earth-metal",
  "transition-metal",
  "post-transition-metal",
  "metalloid",
  "reactive-nonmetal",
  "noble-gas",
  "lanthanide",
  "actinide",
  "unknown"
];

export const elementCategoryLabels: Record<ElementCategory, string> = {
  "alkali-metal": "Alkali metal",
  "alkaline-earth-metal": "Alkaline earth",
  "transition-metal": "Transition metal",
  "post-transition-metal": "Post-transition",
  metalloid: "Metalloid",
  "reactive-nonmetal": "Reactive nonmetal",
  "noble-gas": "Noble gas",
  lanthanide: "Lanthanide",
  actinide: "Actinide",
  unknown: "Unknown"
};

const elementFacts: Record<ElementSymbol, string[]> = {
  H: [
    "Hydrogen is the lightest element.",
    "Stars use Hydrogen as fuel to shine.",
    "Two Hydrogen atoms and one Oxygen atom can make water.",
    "Hydrogen balloons float because Hydrogen gas is lighter than air."
  ],
  He: [
    "Helium makes balloons float without catching fire.",
    "Helium was discovered in the Sun before it was found on Earth.",
    "Liquid Helium is used to cool some powerful magnets."
  ],
  Li: [
    "Lithium is the lightest metal.",
    "Rechargeable phone and laptop batteries often use Lithium.",
    "Lithium can float on water, but it reacts with the water too."
  ],
  Be: [
    "Beryllium is light, stiff, and useful in aerospace parts.",
    "Beryllium lets X-rays pass through it better than many metals.",
    "Gemstones like emerald and aquamarine contain Beryllium."
  ],
  B: [
    "Boron helps make borosilicate glass that handles heat well.",
    "Boron compounds can make green colors in fireworks.",
    "Boron is part of borax, a mineral used in cleaners."
  ],
  C: [
    "Carbon is in every living thing.",
    "Diamond and graphite are both forms of Carbon.",
    "Carbon can link into long chains that help build sugars, plastics, and DNA.",
    "Graphene is a sheet of Carbon only one atom thick."
  ],
  N: [
    "Nitrogen makes up most of the air around you.",
    "Liquid Nitrogen is cold enough to freeze foods very quickly.",
    "Plants need Nitrogen compounds to build proteins."
  ],
  O: [
    "You breathe Oxygen every minute.",
    "Oxygen helps fire burn.",
    "Two Hydrogen atoms and one Oxygen atom can make water.",
    "Oxygen is usually found as O2 in the air."
  ],
  F: [
    "Fluorine is the most reactive nonmetal.",
    "Fluoride compounds help protect teeth in toothpaste.",
    "Fluorine compounds help make nonstick coatings."
  ],
  Ne: [
    "Neon signs glow bright red-orange when electricity passes through the gas.",
    "Neon is a noble gas, so it rarely reacts with other elements.",
    "Neon is used in some lasers and high-voltage indicators."
  ],
  Na: [
    "Sodium is part of table salt when it joins with Chlorine.",
    "Sodium metal is soft enough to cut with a knife.",
    "Sodium street lamps glow with a strong yellow color."
  ],
  Mg: [
    "Magnesium burns with a brilliant white light.",
    "Magnesium is needed by chlorophyll, the green molecule in plants.",
    "Lightweight Magnesium alloys are used in cars, cameras, and tools."
  ],
  Al: [
    "Aluminum is lightweight and easy to shape.",
    "Aluminum foil blocks light, air, and moisture from food.",
    "Aluminum is the most abundant metal in Earth's crust."
  ],
  Si: [
    "Silicon is used to make computer chips and solar cells.",
    "Sand and quartz contain Silicon and Oxygen.",
    "Silicon is the second most abundant element in Earth's crust."
  ],
  P: [
    "Phosphorus helps build DNA, RNA, and bones.",
    "White Phosphorus can glow faintly in air.",
    "Fertilizers often contain Phosphorus compounds to help plants grow."
  ],
  S: [
    "Sulfur is famous for its yellow crystals.",
    "Sulfur compounds can smell like rotten eggs.",
    "Sulfur helps make strong links in some proteins."
  ],
  Cl: [
    "Chlorine helps make table salt when it bonds with Sodium.",
    "Chlorine compounds are used to disinfect swimming pools.",
    "Chlorine gas is greenish-yellow and very reactive."
  ],
  Ar: [
    "Argon is used inside light bulbs to protect the hot filament.",
    "Argon makes up about one percent of Earth's air.",
    "Argon is a noble gas, so it is very unreactive."
  ],
  K: [
    "Potassium is an important nutrient for nerves and muscles.",
    "Bananas are known for containing Potassium compounds.",
    "Pure Potassium metal reacts strongly with water."
  ],
  Ca: [
    "Calcium helps make bones and teeth strong.",
    "Chalk, limestone, and marble contain Calcium compounds.",
    "Calcium metal is soft and silvery when freshly cut."
  ],
  Sc: [
    "Scandium can strengthen lightweight Aluminum alloys.",
    "Scandium was named after Scandinavia.",
    "Scandium is found in tiny amounts in many minerals."
  ],
  Ti: [
    "Titanium is strong, lightweight, and resists rust.",
    "Titanium dioxide makes many white paints and sunscreens look bright.",
    "Titanium is used in some medical implants because the body tolerates it well."
  ],
  V: [
    "Vanadium can make steel stronger.",
    "Vanadium compounds can be purple, green, blue, or yellow.",
    "Vanadium redox batteries can store energy for power grids."
  ],
  Cr: [
    "Chromium gives rubies their red color.",
    "Chromium helps make stainless steel resist rust.",
    "Chrome plating uses Chromium to make shiny protective surfaces."
  ],
  Mn: [
    "Manganese is used in many types of steel.",
    "Manganese dioxide has been used in batteries.",
    "Some Manganese minerals can be deep purple or black."
  ],
  Fe: [
    "Iron is the main ingredient in steel.",
    "Iron in hemoglobin helps blood carry Oxygen.",
    "Iron can rust when it reacts with Oxygen and water."
  ],
  Co: [
    "Cobalt makes rich blue colors in glass and ceramics.",
    "Cobalt is used in some powerful magnets.",
    "Vitamin B12 contains a Cobalt atom."
  ],
  Ni: [
    "Nickel helps make stainless steel tough and shiny.",
    "Nickel is used in some rechargeable batteries.",
    "Some meteorites contain a lot of Nickel and Iron."
  ],
  Cu: [
    "Copper carries electricity very well.",
    "Copper can turn green as it weathers, like the Statue of Liberty.",
    "Bronze is an alloy made mostly from Copper and Tin."
  ],
  Zn: [
    "Zinc coating helps protect steel from rusting.",
    "Brass is an alloy made from Copper and Zinc.",
    "Your body needs small amounts of Zinc to stay healthy."
  ],
  Ga: [
    "Gallium can melt in your hand on a warm day.",
    "Gallium is used in some LEDs and solar cells.",
    "Gallium can make a mirror-like surface when spread on glass."
  ],
  Ge: [
    "Germanium was important in early transistors.",
    "Germanium is transparent to infrared light.",
    "Germanium was named after Germany."
  ],
  As: [
    "Arsenic compounds have been known as poisons for centuries.",
    "Arsenic can be used in some semiconductors.",
    "Arsenic sits on the periodic table's metalloid staircase."
  ],
  Se: [
    "Selenium is needed by the body in tiny amounts.",
    "Selenium can help make red glass.",
    "Some Selenium compounds are used in photocells that respond to light."
  ],
  Br: [
    "Bromine is the only liquid nonmetal at room temperature.",
    "Bromine has a strong reddish-brown color.",
    "Bromine compounds are used in some flame retardants."
  ],
  Kr: [
    "Krypton is named from a Greek word meaning hidden.",
    "Krypton can glow white in some electric lamps.",
    "Krypton is a noble gas, so it usually avoids reactions."
  ],
  Rb: [
    "Rubidium is soft and silvery.",
    "Rubidium can react violently with water.",
    "Rubidium is used in some atomic clocks and research tools."
  ],
  Sr: [
    "Strontium compounds make red fireworks and signal flares.",
    "Strontium was named after Strontian, a village in Scotland.",
    "Strontium can replace Calcium in some minerals."
  ],
  Y: [
    "Yttrium helps make red colors in some screens and LEDs.",
    "Yttrium is used in strong ceramic materials.",
    "Yttrium was named after Ytterby, a village in Sweden."
  ],
  Zr: [
    "Zirconium resists corrosion very well.",
    "Zirconium is used in nuclear reactor fuel cladding.",
    "The gemstone zircon contains Zirconium."
  ],
  Nb: [
    "Niobium helps make strong, lightweight steel alloys.",
    "Niobium is used in some superconducting magnets.",
    "Niobium was named after Niobe from Greek mythology."
  ],
  Mo: [
    "Molybdenum helps steel stay strong at high temperatures.",
    "Molybdenum is needed in tiny amounts by many living things.",
    "Some enzymes use Molybdenum to handle Nitrogen compounds."
  ],
  Tc: [
    "Technetium was the first element made artificially before being found in nature.",
    "Technetium is radioactive.",
    "Technetium-99m is widely used in medical imaging."
  ],
  Ru: [
    "Ruthenium is part of the platinum metal family.",
    "Ruthenium can harden Platinum and Palladium alloys.",
    "Ruthenium compounds are studied for solar cells and catalysts."
  ],
  Rh: [
    "Rhodium is very shiny and resists tarnish.",
    "Rhodium is used in catalytic converters in cars.",
    "Rhodium plating can make jewelry bright and reflective."
  ],
  Pd: [
    "Palladium can absorb lots of Hydrogen gas.",
    "Palladium is used in catalytic converters.",
    "Palladium is part of the platinum metal family."
  ],
  Ag: [
    "Silver conducts electricity better than any other element.",
    "Silver has been used for coins, jewelry, and mirrors.",
    "Silver compounds helped old photographic film capture images."
  ],
  Cd: [
    "Cadmium can make bright yellow and red pigments.",
    "Cadmium is used in some rechargeable batteries.",
    "Cadmium is toxic, so it must be handled carefully."
  ],
  In: [
    "Indium is soft enough to mark paper.",
    "Indium tin oxide helps make touchscreens work.",
    "Indium was named for the indigo-blue line in its spectrum."
  ],
  Sn: [
    "Tin helps make bronze when mixed with Copper.",
    "Tin coating protects steel food cans from rust.",
    "Tin can make a crackling sound called tin cry when bent."
  ],
  Sb: [
    "Antimony has a shiny, silvery look but is brittle.",
    "Antimony compounds are used in some flame retardants.",
    "Antimony can harden Lead in alloys."
  ],
  Te: [
    "Tellurium is sometimes used in solar panels.",
    "Tellurium was named after Tellus, a name for Earth.",
    "Small amounts of Tellurium can make Copper and steel easier to machine."
  ],
  I: [
    "Iodine is needed by the thyroid gland.",
    "Iodine crystals can turn directly into purple vapor when heated.",
    "Iodized salt helps prevent Iodine deficiency."
  ],
  Xe: [
    "Xenon makes a bright white flash in some lamps.",
    "Xenon is used in some spacecraft ion engines.",
    "Xenon can form compounds even though it is a noble gas."
  ],
  Cs: [
    "Cesium is used in very accurate atomic clocks.",
    "Cesium metal is soft and golden.",
    "Cesium reacts explosively with water."
  ],
  Ba: [
    "Barium compounds can make green fireworks.",
    "Barium sulfate is used in some medical X-ray scans.",
    "Barium was named from a Greek word meaning heavy."
  ],
  La: [
    "Lanthanum is used in camera and telescope lenses.",
    "Lanthanum starts the lanthanide series.",
    "Lanthanum compounds can help make rechargeable battery electrodes."
  ],
  Ce: [
    "Cerium is the most abundant rare earth element.",
    "Cerium compounds help polish glass.",
    "Cerium is used in lighter flints."
  ],
  Pr: [
    "Praseodymium can color glass yellow-green.",
    "Praseodymium is used in some strong magnets.",
    "Praseodymium's name means green twin."
  ],
  Nd: [
    "Neodymium helps make some of the strongest permanent magnets.",
    "Neodymium magnets are found in headphones and motors.",
    "Neodymium glass can look purple or red depending on the light."
  ],
  Pm: [
    "Promethium is radioactive.",
    "Promethium was named after Prometheus from Greek mythology.",
    "Promethium is extremely rare in nature."
  ],
  Sm: [
    "Samarium helps make strong magnets that work at high temperatures.",
    "Samarium is used in some cancer treatments as a radioactive isotope.",
    "Samarium was named from the mineral samarskite."
  ],
  Eu: [
    "Europium helps make red and blue colors in screens and lamps.",
    "Europium glows brightly under ultraviolet light.",
    "Europium was named after Europe."
  ],
  Gd: [
    "Gadolinium is used as a contrast agent in some MRI scans.",
    "Gadolinium is strongly magnetic at low temperatures.",
    "Gadolinium was named after chemist Johan Gadolin."
  ],
  Tb: [
    "Terbium helps make green colors in screens and lamps.",
    "Terbium is used in some solid-state devices.",
    "Terbium was named after Ytterby, the Swedish village famous in element names."
  ],
  Dy: [
    "Dysprosium helps magnets keep working at high temperatures.",
    "Dysprosium's name comes from a Greek word meaning hard to get.",
    "Dysprosium is used in some lasers and nuclear reactor control materials."
  ],
  Ho: [
    "Holmium has one of the strongest magnetic moments of any element.",
    "Holmium can color glass yellow or red.",
    "Holmium was named after Stockholm."
  ],
  Er: [
    "Erbium can color glass and ceramics pink.",
    "Erbium is used in some fiber-optic signal amplifiers.",
    "Erbium was named after Ytterby in Sweden."
  ],
  Tm: [
    "Thulium is one of the rarest stable lanthanides.",
    "Thulium can be used in portable X-ray sources.",
    "Thulium was named after Thule, an old name for the far north."
  ],
  Yb: [
    "Ytterbium was named after Ytterby in Sweden.",
    "Ytterbium is used in some atomic clocks.",
    "Ytterbium can help make special lasers."
  ],
  Lu: [
    "Lutetium is the last lanthanide.",
    "Lutetium is used in some medical imaging crystals.",
    "Lutetium was named after Lutetia, the old Latin name for Paris."
  ],
  Hf: [
    "Hafnium is often found mixed with Zirconium minerals.",
    "Hafnium is used in nuclear reactor control rods.",
    "Hafnium was named after Hafnia, the Latin name for Copenhagen."
  ],
  Ta: [
    "Tantalum resists corrosion from many acids.",
    "Tantalum is used in tiny electronic capacitors.",
    "Tantalum was named after Tantalus from Greek mythology."
  ],
  W: [
    "Tungsten has the highest melting point of any element.",
    "Tungsten was used in old-style light bulb filaments.",
    "The symbol W comes from Tungsten's older name, wolfram."
  ],
  Re: [
    "Rhenium has one of the highest melting points of all elements.",
    "Rhenium helps jet engine alloys handle extreme heat.",
    "Rhenium was one of the last naturally occurring elements discovered."
  ],
  Os: [
    "Osmium is one of the densest elements.",
    "Osmium compounds can have a sharp smell.",
    "Osmium is part of the platinum metal family."
  ],
  Ir: [
    "Iridium is very dense and very corrosion resistant.",
    "A layer rich in Iridium helped scientists study the dinosaur-ending asteroid impact.",
    "Iridium is used in spark plugs and hard electrical contacts."
  ],
  Pt: [
    "Platinum is prized for jewelry because it resists tarnish.",
    "Platinum is used in catalytic converters.",
    "Platinum can help speed up chemical reactions."
  ],
  Au: [
    "Gold is so malleable it can be beaten into very thin leaf.",
    "Gold does not tarnish easily.",
    "Gold's symbol Au comes from the Latin word aurum."
  ],
  Hg: [
    "Mercury is a liquid metal at room temperature.",
    "Mercury was once used in thermometers.",
    "Mercury is toxic, so spills are dangerous."
  ],
  Tl: [
    "Thallium is soft and has a bluish-white shine when freshly cut.",
    "Thallium was named for a green line in its spectrum.",
    "Thallium is highly toxic."
  ],
  Pb: [
    "Lead is dense, soft, and easy to shape.",
    "Lead blocks X-rays and other radiation well.",
    "Lead is toxic, so old Lead paint and pipes are health hazards."
  ],
  Bi: [
    "Bismuth can grow rainbow-colored hopper crystals.",
    "Bismuth is used in some stomach medicines.",
    "Bismuth is much less toxic than many neighboring heavy metals."
  ],
  Po: [
    "Polonium was discovered by Marie and Pierre Curie.",
    "Polonium was named after Poland.",
    "Polonium is highly radioactive."
  ],
  At: [
    "Astatine is one of the rarest naturally occurring elements.",
    "Astatine is radioactive.",
    "Astatine's name comes from a Greek word meaning unstable."
  ],
  Rn: [
    "Radon is a radioactive noble gas.",
    "Radon can build up in basements from rocks and soil.",
    "Radon is invisible and odorless."
  ],
  Fr: [
    "Francium is extremely rare and radioactive.",
    "Francium was named after France.",
    "Francium atoms do not last long enough to collect in visible amounts."
  ],
  Ra: [
    "Radium glows because it is radioactive.",
    "Radium was discovered by Marie and Pierre Curie.",
    "Radium was once used in glow-in-the-dark paints before people understood the danger."
  ],
  Ac: [
    "Actinium glows faintly blue in the dark because it is radioactive.",
    "Actinium gives its name to the actinide series.",
    "Actinium is being studied for targeted cancer treatments."
  ],
  Th: [
    "Thorium is named after Thor, the Norse god of thunder.",
    "Thorium is more abundant in Earth's crust than Uranium.",
    "Thorium has been studied as a possible nuclear fuel."
  ],
  Pa: [
    "Protactinium is rare and radioactive.",
    "Protactinium's name means before actinium.",
    "Protactinium is mostly used for research."
  ],
  U: [
    "Uranium is used as fuel in nuclear power plants.",
    "Uranium compounds can make glass glow green under ultraviolet light.",
    "Uranium was named after the planet Uranus."
  ],
  Np: [
    "Neptunium was named after Neptune.",
    "Neptunium was the first transuranium element discovered.",
    "Neptunium is radioactive and mostly used for research."
  ],
  Pu: [
    "Plutonium was named after Pluto.",
    "Plutonium is used in some spacecraft power sources.",
    "Plutonium is radioactive and must be handled with extreme care."
  ],
  Am: [
    "Americium is used in many smoke detectors.",
    "Americium was named after the Americas.",
    "Americium is radioactive."
  ],
  Cm: [
    "Curium was named after Marie and Pierre Curie.",
    "Curium glows because its radioactivity releases energy.",
    "Curium is made in nuclear reactors and research labs."
  ],
  Bk: [
    "Berkelium was named after Berkeley, California.",
    "Berkelium is radioactive and human-made.",
    "Berkelium helped scientists make even heavier elements."
  ],
  Cf: [
    "Californium was named after California.",
    "Californium can release many neutrons.",
    "Californium is used in some neutron sources for industry and research."
  ],
  Es: [
    "Einsteinium was named after Albert Einstein.",
    "Einsteinium was discovered in debris from a hydrogen bomb test.",
    "Einsteinium is radioactive and made only in tiny amounts."
  ],
  Fm: [
    "Fermium was named after physicist Enrico Fermi.",
    "Fermium was discovered in debris from a hydrogen bomb test.",
    "Fermium is radioactive and made atom by atom."
  ],
  Md: [
    "Mendelevium was named after Dmitri Mendeleev.",
    "Mendelevium was first made one atom at a time.",
    "Mendelevium is radioactive and used only for research."
  ],
  No: [
    "Nobelium was named after Alfred Nobel.",
    "Nobelium is radioactive and human-made.",
    "Nobelium atoms are produced in particle accelerators."
  ],
  Lr: [
    "Lawrencium was named after Ernest Lawrence.",
    "Lawrencium is the last actinide.",
    "Lawrencium is radioactive and made in tiny amounts."
  ],
  Rf: [
    "Rutherfordium was named after Ernest Rutherford.",
    "Rutherfordium is a human-made superheavy element.",
    "Rutherfordium atoms last only a short time before decaying."
  ],
  Db: [
    "Dubnium was named after Dubna, Russia.",
    "Dubnium is a human-made superheavy element.",
    "Dubnium is studied one atom at a time."
  ],
  Sg: [
    "Seaborgium was named after chemist Glenn Seaborg.",
    "Seaborgium is a human-made superheavy element.",
    "Seaborgium is radioactive and has no everyday uses."
  ],
  Bh: [
    "Bohrium was named after Niels Bohr.",
    "Bohrium is a human-made superheavy element.",
    "Bohrium atoms decay quickly after they are made."
  ],
  Hs: [
    "Hassium was named after the German state of Hesse.",
    "Hassium is a human-made superheavy element.",
    "Hassium is radioactive and exists only in tiny amounts."
  ],
  Mt: [
    "Meitnerium was named after physicist Lise Meitner.",
    "Meitnerium is a human-made superheavy element.",
    "Meitnerium has only been made atom by atom."
  ],
  Ds: [
    "Darmstadtium was named after Darmstadt, Germany.",
    "Darmstadtium is a human-made superheavy element.",
    "Darmstadtium decays so quickly that it has no everyday uses."
  ],
  Rg: [
    "Roentgenium was named after Wilhelm Roentgen, discoverer of X-rays.",
    "Roentgenium is a human-made superheavy element.",
    "Roentgenium atoms are made in particle accelerators."
  ],
  Cn: [
    "Copernicium was named after Nicolaus Copernicus.",
    "Copernicium is a human-made superheavy element.",
    "Copernicium is predicted to behave differently from lighter group 12 metals."
  ],
  Nh: [
    "Nihonium was named after Nihon, a Japanese name for Japan.",
    "Nihonium was the first element named from East Asia.",
    "Nihonium is a human-made superheavy element."
  ],
  Fl: [
    "Flerovium was named after the Flerov Laboratory in Dubna.",
    "Flerovium is a human-made superheavy element.",
    "Flerovium is so short-lived that scientists study only a few atoms."
  ],
  Mc: [
    "Moscovium was named after the Moscow region.",
    "Moscovium is a human-made superheavy element.",
    "Moscovium atoms decay quickly after being created."
  ],
  Lv: [
    "Livermorium was named after Lawrence Livermore National Laboratory.",
    "Livermorium is a human-made superheavy element.",
    "Livermorium has no everyday uses because it decays quickly."
  ],
  Ts: [
    "Tennessine was named after Tennessee.",
    "Tennessine is a human-made superheavy element.",
    "Tennessine sits in the halogen group but may behave unlike lighter halogens."
  ],
  Og: [
    "Oganesson was named after physicist Yuri Oganessian.",
    "Oganesson is the heaviest named element.",
    "Oganesson is a noble gas on the table, but its chemistry is still mostly predicted."
  ]
};

const oxygenReaction: ElementModel["reactions"] = [
  {
    id: "water",
    label: "Make water",
    equation: "2H2 + O2 -> 2H2O",
    result: "Hydrogen and Oxygen can combine to make water."
  }
];

function createFacts(definition: ElementDefinition) {
  return elementFacts[definition.symbol as ElementSymbol];
}

function createElement(definition: ElementDefinition): ElementModel {
  const neutrons = definition.massNumber - definition.atomicNumber;
  return {
    symbol: definition.symbol as ElementSymbol,
    name: definition.name,
    atomicNumber: definition.atomicNumber,
    protons: definition.atomicNumber,
    neutrons,
    shells: [...definition.shells],
    state: definition.state,
    category: definition.category,
    accent: categoryAccents[definition.category],
    facts: createFacts(definition),
    reactions: definition.symbol === "O" ? oxygenReaction : []
  };
}

export const elements = Object.fromEntries(
  elementDefinitions.map((definition) => [definition.symbol, createElement(definition)])
) as Record<ElementSymbol, ElementModel>;

export const periodicTablePreview: PeriodicTableElement[] = elementDefinitions.map((definition) => ({
  atomicNumber: definition.atomicNumber,
  symbol: definition.symbol as ElementSymbol,
  name: definition.name,
  group: definition.group,
  period: definition.period,
  category: definition.category,
  enabled: true
}));

export function getElement(symbol: ElementSymbol): ElementModel {
  return elements[symbol];
}
