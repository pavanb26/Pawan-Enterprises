/** Catalogue data, taken from the Pawan Enterprises product brochure. */

const photos = import.meta.glob<string>("@/assets/products/*.webp", {
  eager: true,
  import: "default",
});

export type Product = {
  id: string;
  name: string;
  brand: string;
  /** What it is, in a few words. */
  type: string;
  category: string;
  packs: string[];
  specs: [label: string, value: string][];
  features?: string[];
  /** Missing when there is no pack photo yet. */
  image?: string;
};

export const categories = [
  { slug: "tiles", name: "Tile fixing", summary: "Adhesives, grout and cleaner", cover: ["smartcare-tot", "roff-tile-adhesive"] },
  { slug: "putty", name: "Putty and plaster", summary: "Level and smooth any wall", cover: ["birla-waterproof-putty", "super-stucco"] },
  { slug: "paint", name: "Paint and primer", summary: "Primer, texture and distemper", cover: ["pentora-primer", "primacoat"] },
  { slug: "cement", name: "Cement and block work", summary: "White cement, mortar, additives", cover: ["birla-cement", "jointblock-101"] },
  { slug: "waterproofing", name: "Waterproofing", summary: "Birla White SeepGuard range", cover: ["seepguard"] },
  { slug: "wood", name: "Wood glue and sealants", summary: "TruGrip adhesives, spray, tape", cover: ["trugrip-dynamo", "trugrip-ultra"] },
];

const ASIAN = "Asian Paints";
const BIRLA = "Birla White";
const JOINT = "JointSeal";
const PENTORA = "Pentora Paints";

const jointsealCoverage =
  "Approx. 3.5–4.5 kg/m² with a 6 mm square notched trowel at 3 mm bed thickness. Varies with surface, tile size and technique.";
const jointsealShelf = "12 months in original sealed pack, stored cool, dry and shaded";

const list: Omit<Product, "image">[] = [
  {
    id: "smartcare-nta", name: "SmartCare Tile Adhesive NTA", brand: ASIAN, type: "Tile adhesive", category: "tiles",
    packs: ["20 kg", "30 kg"],
    specs: [["Colour", "Grey"], ["Coverage", "2–2.5 sq. ft per kg"], ["Open time", "10 minutes"], ["Pot life", "3 hours"], ["Shelf life", "1 year"]],
  },
  {
    id: "smartcare-ezy-white", name: "SmartCare Ezy White Tile Adhesive", brand: ASIAN, type: "White tile adhesive", category: "tiles",
    packs: ["20 kg"],
    specs: [["Colour", "White"], ["Coverage", "2–2.5 sq. ft per kg"], ["Open time", "10–15 minutes"], ["Pot life", "3 hours"], ["Shelf life", "1 year"]],
  },
  {
    id: "smartcare-tot", name: "SmartCare Tile on Tile Adhesive", brand: ASIAN, type: "Adhesive for laying tile on tile", category: "tiles",
    packs: ["20 kg", "30 kg"],
    specs: [["Colour", "White"], ["Coverage", "2–2.5 sq. ft per kg"], ["Open time", "15–20 minutes"], ["Pot life", "3 hours"], ["Shelf life", "1 year"]],
  },
  {
    id: "roff-tile-adhesive", name: "Roff Tile Adhesive", brand: "Roff", type: "Tile adhesive, interior and exterior", category: "tiles",
    packs: ["20 kg", "30 kg"],
    specs: [["Types", "T01, T02, T03"], ["Colour", "Grey"], ["Form", "Powder"]],
  },
  {
    id: "lite-50", name: "JointSeal Lite 50", brand: JOINT, type: "Grey tile adhesive", category: "tiles",
    packs: ["20 kg", "40 kg"],
    specs: [["Colour", "Grey"], ["Coverage", jointsealCoverage], ["Shelf life", jointsealShelf]],
    features: ["Smooth to trowel", "Self curing", "Ready to use, single component", "Low VOC", "Excellent bonding strength"],
  },
  {
    id: "base-101", name: "JointSeal Base 101", brand: JOINT, type: "Grey tile adhesive, class C1TE", category: "tiles",
    packs: ["20 kg", "40 kg"],
    specs: [["Colour", "Grey"], ["Classification", "C1TE"], ["Coverage", jointsealCoverage], ["Shelf life", jointsealShelf]],
    features: ["Extended open time and slip resistance", "Excellent bonding strength", "Low VOC", "Ready to use, single component", "Self curing", "Add JointSeal Powermix admixture for exterior use"],
  },
  {
    id: "standard-201", name: "JointSeal Standard+ 201 Ultra", brand: JOINT, type: "Polymer-modified tile adhesive", category: "tiles",
    packs: ["20 kg", "40 kg"],
    specs: [["Colour", "Grey, White"], ["Coverage", jointsealCoverage], ["Shelf life", jointsealShelf]],
    features: ["High bond strength for vitrified and ceramic tiles", "Polymer-modified for adhesion and flexibility", "Self curing", "Low VOC", "Ready to use, single component", "Add JointSeal Powermix admixture for exterior use"],
  },
  {
    id: "tilestix", name: "Birla White TileStix", brand: BIRLA, type: "Tile adhesive", category: "tiles",
    packs: ["20 kg"],
    specs: [["Types", "Tx1, Tx2, Tx3"], ["Colour", "White"], ["Form", "Powder"]],
  },
  {
    id: "magikol", name: "MagiKol Adhesive", brand: "MagiKol", type: "Floor and wall thin-set adhesive", category: "tiles",
    packs: ["20 kg"],
    specs: [["Colour", "White"], ["Form", "Powder"]],
  },
  {
    id: "smartcare-grout", name: "SmartCare Tile Grout", brand: ASIAN, type: "Cement-based tile grout", category: "tiles",
    packs: ["1 kg"],
    specs: [["Colours", "9 shades"], ["Mixing ratio", "30% water"], ["Pot life", "1 hour"], ["Drying time", "24 hours"], ["Coverage", "Depends on tile size and joint width"], ["Shelf life", "1 year"]],
  },
  {
    id: "tile-cleaner", name: "SmartCare Tile Cleaner", brand: ASIAN, type: "Acid-based tile cleaner", category: "tiles",
    packs: ["500 ml", "1 litre"],
    specs: [["Colour", "Blue liquid"], ["Chemistry", "Acid based"], ["Soaking time", "5 minutes"], ["Coverage", "Depends on porosity and how dirty the tile is"]],
  },
  {
    id: "birla-putty", name: "Birla White Putty", brand: BIRLA, type: "Wall putty, interior and exterior", category: "putty",
    packs: ["25 kg", "40 kg"],
    specs: [["Type", "Waterproof, interior and exterior"], ["Colour", "White"], ["Form", "Powder"]],
  },
  {
    id: "birla-waterproof-putty", name: "Birla White Waterproof Putty", brand: BIRLA, type: "Waterproof wall putty", category: "putty",
    packs: ["30 kg"],
    specs: [["Material", "White cement with active German silicon polymers"], ["Coverage", "450–600 sq. ft per bag (15–20 sq. ft per kg in 2 coats)"], ["Finish", "Smooth and glossy"], ["Use on", "Interior and exterior walls"]],
    features: ["2X enhanced waterproofing"],
  },
  {
    id: "levelplast", name: "Birla White LevelPlast", brand: BIRLA, type: "Levelling plaster, interior and exterior", category: "putty",
    packs: ["20 kg"],
    specs: [["Colour", "White"], ["Form", "Powder"], ["Use on", "Interior and exterior walls"]],
  },
  {
    id: "super-stucco", name: "UltraTech Super Stucco", brand: "UltraTech", type: "Wall finishing plaster", category: "putty",
    packs: ["25 kg"],
    specs: [["Colour", "Grey"], ["Form", "Powder"], ["Use on", "Interior and exterior walls"]],
  },
  {
    id: "pentora-putty", name: "Pentora Wall Putty", brand: PENTORA, type: "Wall putty", category: "putty",
    packs: ["1 kg", "5 kg"],
    specs: [["Colour", "White"], ["Form", "Powder"]],
  },
  {
    id: "jointseal-pop", name: "Joint Seal POP", brand: JOINT, type: "Plaster of Paris", category: "putty",
    packs: ["1 kg", "5 kg"],
    specs: [["Colour", "White"], ["Form", "Powder"], ["Packaging", "Packet, woven sack"]],
  },
  {
    id: "pentora-primer", name: "Pentora Acrylic Primer", brand: PENTORA, type: "Interior and exterior primer", category: "paint",
    packs: ["1 litre", "4 litre", "10 litre", "20 litre"],
    specs: [["Colour", "White"], ["Form", "Liquid"], ["Use on", "Interior and exterior walls"]],
  },
  {
    id: "pentora-primer-blue", name: "Pentora Acrylic Primer (blue pack)", brand: PENTORA, type: "Interior and exterior primer", category: "paint",
    packs: ["1 litre", "4 litre", "10 litre", "20 litre"],
    specs: [["Colour", "White"], ["Form", "Liquid"], ["Use on", "Interior and exterior walls"]],
  },
  {
    id: "primacoat", name: "Birla White PrimaCoat", brand: BIRLA, type: "Interior and exterior primer", category: "paint",
    packs: ["1 litre", "4 litre", "10 litre", "20 litre"],
    specs: [["Colour", "White"], ["Form", "Liquid"], ["Use on", "Interior and exterior walls"]],
  },
  {
    id: "activcoat", name: "Birla White ActivCoat", brand: BIRLA, type: "Interior and exterior primer", category: "paint",
    packs: ["1 litre", "4 litre", "10 litre", "20 litre"],
    specs: [["Colour", "White"], ["Form", "Liquid"], ["Use on", "Interior and exterior walls"]],
  },
  {
    id: "birla-texture", name: "Birla White Texture", brand: BIRLA, type: "Trowel and roller finish texture", category: "paint",
    packs: ["20 kg"],
    specs: [["Finishes", "Trowel finish, roller finish"], ["Colour", "White"], ["Form", "Powder"], ["Use on", "Exterior walls, interior walls, plaster"]],
  },
  {
    id: "trutonex", name: "Birla White Trutonex", brand: BIRLA, type: "Distemper paint", category: "paint",
    packs: ["20 kg"],
    specs: [["Colour", "White"], ["Form", "Powder"], ["Use on", "Interior and exterior walls"]],
  },
  {
    id: "birla-cement", name: "Birla White Cement", brand: BIRLA, type: "White cement", category: "cement",
    packs: ["1 kg", "5 kg", "50 kg"],
    specs: [["Colour", "White"], ["Form", "Powder"]],
  },
  {
    id: "jointseal-white-cement", name: "Joint Seal White Cement", brand: JOINT, type: "White cement", category: "cement",
    packs: ["1 kg × 25 packets"],
    specs: [["Colour", "White"], ["Form", "Powder"], ["Packaging", "Bag"]],
  },
  {
    id: "block-mortar", name: "SmartCare Block Joining Mortar", brand: ASIAN, type: "Mortar for laying blocks", category: "cement",
    packs: ["40 kg"],
    specs: [["Colour", "Grey"], ["Coverage", "2–2.5 sq. ft per kg"], ["Mixing ratio", "25% water"], ["Pot life", "4–5 hours"], ["Compressive strength", "12 MPa"]],
  },
  {
    id: "jointblock-101", name: "JointSeal JointBlock JB 101", brand: JOINT, type: "Block joining adhesive", category: "cement",
    packs: ["40 kg"],
    specs: [["Colour", "Grey"], ["Shelf life", "12 months in original sealed pack, stored dry and covered"]],
    features: ["Less curing after application", "Excellent bonding to blocks and bricks", "Saves time", "High strength adhesion", "Consistent quality", "No shrinkage cracks at joints"],
  },
  {
    id: "cemboost", name: "SmartCare Cemboost 200", brand: ASIAN, type: "Cement additive", category: "cement",
    packs: ["1 litre", "5 litre", "10 litre", "20 litre", "50 litre"],
    specs: [["Colour", "Clear"], ["Mixing ratio", "200 ml per 50 kg bag of cement"]],
  },
  {
    id: "repairmax", name: "SmartCare RepairMax 200", brand: ASIAN, type: "Cement additive for repairs", category: "cement",
    packs: ["1 litre", "5 litre", "10 litre", "20 litre", "50 litre"],
    specs: [["Colour", "Clear"], ["Mixing ratio", "200 ml per 50 kg bag of cement"]],
  },
  {
    id: "seepguard", name: "Birla White SeepGuard", brand: BIRLA, type: "Waterproofing powder", category: "waterproofing",
    packs: ["15 kg"],
    specs: [["Types", "Horizontal, vertical"], ["Colour", "White"], ["Form", "Powder"]],
  },
  {
    id: "seepguard-2k", name: "Birla White SeepGuard 2K", brand: BIRLA, type: "Waterproofing, interior and exterior", category: "waterproofing",
    packs: ["3 kg", "15 kg"],
    specs: [["Colour", "White"], ["Form", "Powder"], ["Use on", "Interior and exterior"]],
  },
  {
    id: "trugrip-ultra", name: "TruGrip Ultra", brand: ASIAN, type: "Wood adhesive", category: "wood",
    packs: ["800 g"],
    specs: [["Form", "Liquid"], ["Use for", "Plywood work, laminate pasting, painting, art and craft"]],
  },
  {
    // The brochure prints Xtremoseal's details beside this product, so only what the pack shows is listed.
    id: "trugrip-dynamo", name: "TruGrip Dynamo", brand: ASIAN, type: "Waterproof wood adhesive", category: "wood",
    packs: [],
    specs: [],
  },
  {
    id: "trugrip-securalock", name: "TruGrip Securalock", brand: ASIAN, type: "All-purpose wood adhesive", category: "wood",
    packs: ["1 kg", "50 kg"],
    specs: [["Base", "Synthetic resin (PVA)"], ["Use for", "Plywood, laminates"], ["Setting", "Fast"], ["Colour", "Milky white"], ["Shelf life", "18 months"]],
    features: ["Water resistant", "Heat resistant"],
  },
  {
    id: "trugrip-suprema", name: "TruGrip Suprema PVC", brand: ASIAN, type: "PVC adhesive", category: "wood",
    packs: ["5 kg"],
    specs: [["Strength", "High"], ["Use on", "PVC"], ["Colour", "Clear"], ["Packaging", "Jar"]],
  },
  {
    id: "trugrip-xtreme", name: "TruGrip Xtreme", brand: ASIAN, type: "Synthetic rubber adhesive", category: "wood",
    packs: ["1 litre"],
    specs: [["Base", "Synthetic rubber"], ["Use for", "Laminate pasting"], ["Packaging", "Tin can"]],
    features: ["Heat proof", "Long durability", "Fast drying", "Easy to use"],
  },
  {
    id: "ezycr8", name: "ezyCR8 Spray", brand: ASIAN, type: "Spray adhesive", category: "wood",
    packs: [],
    specs: [["Tack-off time", "1–2 minutes"], ["Open time", "Up to 15 minutes"], ["Use for", "Woodworking, modular furniture, upholstery and mattresses"]],
    features: ["Bonds in minutes instead of 24 hours"],
  },
  {
    id: "xtremoseal", name: "Xtremoseal", brand: ASIAN, type: "General purpose silicone sealant", category: "wood",
    packs: ["280 ml"],
    specs: [["Colours", "Clear, white, black"], ["Box", "25 pieces"]],
  },
  {
    id: "supreme-tape", name: "TruGrip Supreme Masking Tape", brand: ASIAN, type: "Paper masking tape", category: "wood",
    packs: ["20 m", "40 m"],
    specs: [["Material", "Paper"], ["Colour", "White"]],
  },
];

export const products: Product[] = list.map((p) => ({
  ...p,
  image: photos[`/src/assets/products/${p.id}.webp`],
}));

export const brandNames = [...new Set(products.map((p) => p.brand))];

/** Links from the first version of the site still work. */
export const movedProducts: Record<string, string> = {
  "white-cement": "birla-cement",
  "wall-putty": "birla-putty",
  "acrylic-primer": "pentora-primer",
  "texture-paint": "birla-texture",
  "tile-adhesive": "standard-201",
  "tile-adhesive-ap": "smartcare-nta",
  "tile-grout": "smartcare-grout",
  "waterproof-chemical": "seepguard-2k",
};

export const getProduct = (id?: string) => products.find((p) => p.id === id);

export const productsIn = (slug: string) => products.filter((p) => p.category === slug);

/** Lowercases and turns "20 kg" into "20kg" so a search for either form finds the other. */
const normalize = (s: string) => s.toLowerCase().replace(/(\d)\s+(?=[a-z])/g, "$1");

const levenshtein = (a: string, b: string): number => {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] =
        a[i - 1] === b[j - 1]
          ? prev[j - 1]
          : 1 + Math.min(prev[j - 1], prev[j], row[j - 1]);
    }
    prev = row;
  }
  return prev[b.length];
};

/** Exact substring match, or (for words of 4+ letters, not numbers) one typo away from a word in the text. */
const matches = (text: string, word: string) => {
  if (text.includes(word)) return true;
  if (word.length < 4 || /^\d+$/.test(word)) return false;
  return text.split(/[^a-z0-9]+/).some((token) => token.length >= 4 && levenshtein(token, word) <= 1);
};

/** Best match first: name and type, then category, then pack sizes, specs and brand. */
const tiers = (p: Product): string[] => [
  normalize(`${p.name} ${p.type}`),
  normalize(categories.find((c) => c.slug === p.category)?.name ?? ""),
  normalize(`${p.brand} ${p.packs.join(" ")} ${p.specs.map(([, value]) => value).join(" ")}`),
];

export const searchProducts = (query: string, category?: string, brand?: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return products
    .filter((p) => (!category || p.category === category) && (!brand || p.brand === brand))
    .map((p) => {
      const text = tiers(p);
      let rank = 0;
      for (const w of words) {
        const tier = text.findIndex((t) => matches(t, w));
        if (tier === -1) return { p, rank: -1 };
        rank = Math.max(rank, tier);
      }
      return { p, rank };
    })
    .filter(({ rank }) => rank !== -1)
    .sort((a, b) => a.rank - b.rank)
    .map(({ p }) => p);
};
