type ElementCategory =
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

const customFacts: Partial<Record<ElementSymbol, string[]>> = {
  H: ["Hydrogen is the lightest element.", "It helps make water with Oxygen."],
  C: ["Carbon is in every living thing.", "Diamond and graphite are both Carbon."],
  O: [
    "You breathe Oxygen every minute.",
    "Oxygen helps fire burn.",
    "Two Hydrogen atoms and one Oxygen atom can make water.",
    "Oxygen is usually found as O2 in the air."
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

function createFacts(definition: ElementDefinition, neutrons: number) {
  const custom = customFacts[definition.symbol as ElementSymbol];
  if (custom) return custom;

  const shellLabel = definition.shells.length === 1 ? "shell" : "shells";
  const stateText =
    definition.state === "unknown" ? "has no confirmed room-temperature state" : `is a ${definition.state}`;

  return [
    `${definition.name} has ${definition.atomicNumber} protons in its nucleus.`,
    `This model places ${definition.atomicNumber} electrons across ${definition.shells.length} ${shellLabel}.`,
    `The teaching nucleus uses ${neutrons} neutrons, based on a common mass number.`,
    `${definition.name} ${stateText} at room temperature.`
  ];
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
    facts: createFacts(definition, neutrons),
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
  enabled: true
}));

export function getElement(symbol: ElementSymbol): ElementModel {
  return elements[symbol];
}
