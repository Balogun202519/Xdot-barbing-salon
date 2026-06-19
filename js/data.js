/* ---------------------------------------------------------
   DATA — products (shop), services (tariff) & barbers
--------------------------------------------------------- */

const PRODUCTS = [
  {
    id: "p1",
    name: "Matte Clay Pomade",
    category: "Styling",
    price: 4500,
    stock: 24,
    swatch: "linear-gradient(160deg, #2A241F 0%, #2A241F 55%, #C1442C 55%, #C1442C 100%)",
    description: "Strong hold, zero shine. Built for skin fades and line-ups.",
  },
  {
    id: "p2",
    name: "Beard Growth Oil",
    category: "Beard Care",
    price: 3800,
    stock: 31,
    swatch: "linear-gradient(160deg, #2A241F 0%, #2A241F 40%, #2E5C7E 40%, #2E5C7E 100%)",
    description: "Sandalwood-scented oil that softens and conditions facial hair.",
  },
  {
    id: "p3",
    name: "Professional Clipper Set",
    category: "Tools",
    price: 32000,
    stock: 9,
    swatch: "repeating-linear-gradient(115deg, #2A241F 0 10px, #C9A14A 10px 12px)",
    description: "Cordless, dual-voltage clippers with 8 guard combs.",
  },
  {
    id: "p4",
    name: "Cooling Aftershave Balm",
    category: "Shave Care",
    price: 3200,
    stock: 40,
    swatch: "radial-gradient(circle at 50% 35%, #C9A14A 0 38%, #2A241F 38% 100%)",
    description: "Alcohol-free balm that calms razor burn and tightens pores.",
  },
  {
    id: "p5",
    name: "Barber Cape — Pinstripe",
    category: "Accessories",
    price: 5200,
    stock: 18,
    swatch: "linear-gradient(180deg, #2A241F 0%, #2A241F 60%, #C1442C 60% 64%, #2A241F 64% 100%)",
    description: "Water-resistant nylon cape with adjustable snap closure.",
  },
  {
    id: "p6",
    name: "Sea Salt Hair Spray",
    category: "Styling",
    price: 4000,
    stock: 27,
    swatch: "linear-gradient(180deg, #2A241F 0%, #2A241F 35%, #2E5C7E 35%, #2E5C7E 100%)",
    description: "Texturising spray for natural-looking volume and grip.",
  },
  {
    id: "p7",
    name: "Wooden Comb & Brush Duo",
    category: "Accessories",
    price: 2800,
    stock: 35,
    swatch: "repeating-linear-gradient(90deg, #2A241F 0 6px, #B8A88E 6px 8px)",
    description: "Hand-finished beechwood comb paired with a boar-bristle brush.",
  },
  {
    id: "p8",
    name: "Hot Towel Warmer Spray",
    category: "Shave Care",
    price: 2500,
    stock: 22,
    swatch: "linear-gradient(160deg, #2A241F 0 60%, #C1442C 60% 100%)",
    description: "Eucalyptus mist for the hot-towel step of a classic shave.",
  },
];

const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

const SERVICES = [
  { id: "skin-fade", name: "Skin Fade", price: 4500, duration: 40, featured: true },
  { id: "taper-cut", name: "Taper Cut", price: 4000, duration: 35, featured: false },
  { id: "beard-sculpt", name: "Beard Sculpt", price: 2500, duration: 20, featured: false },
  { id: "fade-beard-combo", name: "Fade + Beard Combo", price: 6000, duration: 55, featured: true },
  { id: "kids-cut", name: "Kids Cut (under 12)", price: 3000, duration: 30, featured: false },
  { id: "hot-towel-shave", name: "Hot Towel Shave", price: 3000, duration: 25, featured: false },
];

const BARBERS = [
  { id: "tunde", name: 'Tunde "Blade" Aro', role: "Skin fades & line-ups", initials: "TA" },
  { id: "chidi", name: "Chidi Obi", role: "Beard sculpting specialist", initials: "CO" },
  { id: "femi", name: "Femi Ade", role: "Hair tattoo & design", initials: "FA" },
  { id: "bashir", name: "Bashir Lawal", role: "Classic cuts & shaves", initials: "BL" },
];
