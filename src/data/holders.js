// Single source of truth for the LAYERGRIP showcase: products, prices, stock, customizer rules.
// Image paths point to public/images/ — drop real photos there with the same filenames.

export const MATERIALS = {
  'PLA+': {
    id: 'PLA+',
    blurb: 'Eco-friendly, crisp matte finish. Easiest to print, great detail.',
    durability: 62,
    heat: 38,
    stiffness: 78,
    tg: '60°C',
    weightMult: 0.97,
  },
  PETG: {
    id: 'PETG',
    blurb: 'Heat-resistant with a slight flex. Survives car dashboards.',
    durability: 80,
    heat: 74,
    stiffness: 60,
    tg: '80°C',
    weightMult: 1.0,
  },
  'CF-PLA': {
    id: 'CF-PLA',
    blurb: 'Carbon-fiber matte strength. Rigid, stable, premium touch.',
    durability: 90,
    heat: 56,
    stiffness: 96,
    tg: '60°C',
    weightMult: 1.05,
  },
};

export const COLORS = [
  { id: 'carbon', name: 'Matte Carbon Black', hex: '#1C1E24', glow: '#8C96AA' },
  { id: 'signal', name: 'Signal Orange', hex: '#FF5722', glow: '#FF5722' },
  { id: 'gold', name: 'Silk Gold', hex: '#D4A93C', glow: '#E8C36A' },
  { id: 'cyan', name: 'Cyber Cyan', hex: '#00E5FF', glow: '#00E5FF' },
  { id: 'glacier', name: 'Translucent Glacier', hex: '#A9E4F2', glow: '#CFF4FB' },
  { id: 'olive', name: 'Olive Tactical', hex: '#5E6B34', glow: '#9AAB5C' },
];

export const CATEGORIES = ['All', 'Desk', 'Travel', 'Mechanical', 'Audio', 'Mounts', 'Smart'];

// price in INR, stock = units available to ship now (0 = out of stock)
export const HOLDERS = [
  {
    id: 'origami',
    index: '01',
    name: 'Origami-Fold Pocket Stand',
    short: 'Origami Pocket',
    category: 'Travel',
    tagline: 'Card-sized. Print-in-place. Folds in 2 seconds.',
    image: '/images/holders/01-origami-fold-pocket.jpg',
    printMin: 38,
    filamentG: 5,
    materials: ['PLA+', 'CF-PLA'],
    defaultMaterial: 'PLA+',
    infill: 15,
    useCases: ['Cafés and coworking', 'Pocket carry', 'Flights and trains'],
    description: 'A paper-thin hinge lattice that prints fully assembled. One fold turns a card into a landscape stand.',
    accent: '#FF5722',
    price: 499,
    stock: 24,
  },
  {
    id: 'aero',
    index: '02',
    name: 'Aero-Voronoi Desk Dock',
    short: 'Aero Desk Dock',
    category: 'Desk',
    tagline: 'Organic Voronoi lattice. Lightweight. Cable-routed.',
    image: '/images/holders/02-aero-voronoi-desk-dock.jpg',
    printMin: 152,
    filamentG: 38,
    materials: ['PLA+', 'PETG'],
    defaultMaterial: 'PLA+',
    infill: 12,
    useCases: ['Coding setups', 'Charging cable routing', 'Second-screen calls'],
    description: 'Honeycomb-style lattice removes mass where stress is low. A hidden channel routes your charging cable behind the dock.',
    accent: '#00E5FF',
    price: 1299,
    stock: 6,
  },
  {
    id: 'ratchet',
    index: '03',
    name: 'Ratchet-Gear Tilt Pro',
    short: 'Ratchet Tilt Pro',
    category: 'Mechanical',
    tagline: 'Interlocking gears. 15°–75° in smooth steps. Zero screws.',
    image: '/images/holders/03-ratchet-gear-tilt-pro.jpg',
    printMin: 210,
    filamentG: 74,
    materials: ['CF-PLA', 'PETG'],
    defaultMaterial: 'CF-PLA',
    infill: 40,
    useCases: ['Video calls', 'Recipe reading', 'Long-form movies'],
    description: 'Printed gear teeth lock at every click of the ratchet. Adjust with one thumb, no tools, no friction wear.',
    accent: '#D4A93C',
    price: 1899,
    stock: 0,
  },
  {
    id: 'acoustic',
    index: '04',
    name: 'Acoustic-Horn Sound Dock',
    short: 'Acoustic Horn',
    category: 'Audio',
    tagline: 'Passive internal horn. Louder speakers. Zero batteries.',
    image: '/images/holders/04-acoustic-horn-sound-dock.jpg',
    printMin: 185,
    filamentG: 58,
    materials: ['PETG', 'PLA+'],
    defaultMaterial: 'PETG',
    infill: 25,
    useCases: ['Kitchen music', 'Bedside alarms', 'Podcasts on desk'],
    description: 'A tuned exponential horn channels the phone speaker forward. The acoustic chamber is sized from measured speaker frequency response.',
    accent: '#00E5FF',
    price: 1599,
    stock: 12,
  },
  {
    id: 'stealth',
    index: '05',
    name: 'Stealth Wall & Bedside Mount',
    short: 'Stealth Wall Mount',
    category: 'Mounts',
    tagline: 'Flush wall cradle with an integrated cord wrap.',
    image: '/images/holders/05-stealth-wall-bedside.jpg',
    printMin: 240,
    filamentG: 66,
    materials: ['PETG', 'CF-PLA'],
    defaultMaterial: 'PETG',
    infill: 35,
    useCases: ['Nightstand charging', 'Wall cradle in hallways', 'Kitchen counter'],
    description: 'Sits flush against drywall with a concealed cord spool. Wall plug included in the print file for standard anchors.',
    accent: '#FF5722',
    price: 1199,
    stock: 3,
  },
  {
    id: 'clamp',
    index: '06',
    name: 'Clamp-Lock Travel & Vent Mount',
    short: 'Clamp-Lock Vent',
    category: 'Travel',
    tagline: 'Spring-flex PETG grip for car vents, bike bars and tray tables.',
    image: '/images/holders/06-clamp-lock-travel-vent.jpg',
    printMin: 96,
    filamentG: 29,
    materials: ['PETG', 'CF-PLA'],
    defaultMaterial: 'PETG',
    infill: 60,
    useCases: ['Car vents', 'Bike handlebars', 'Airplane tray tables'],
    description: 'Flex-arm clamp engineered for 3–8 mm rails. PETG spring geometry keeps grip tight over long drives.',
    accent: '#D4A93C',
    price: 699,
    stock: 40,
  },
  {
    id: 'display',
    index: '07',
    name: 'Rear-Display Stand',
    short: 'Rear Display',
    category: 'Smart',
    tagline: 'A 2.8" display mounted on the back. Timers, recipes, calendar.',
    image: '/images/holders/07-rear-display-stand.jpg',
    printMin: 225,
    filamentG: 61,
    materials: ['PETG', 'CF-PLA'],
    defaultMaterial: 'PETG',
    infill: 30,
    useCases: ['Kitchen timers', 'Desk clock', 'Live recipe cards'],
    description: 'The stand carries a small display in a recessed rear bay with a cable channel down the spine. Works with any phone that supports a companion app.',
    accent: '#00E5FF',
    price: 1499,
    stock: 9,
  },
  {
    id: 'speaker',
    index: '08',
    name: 'Smart-Speaker Dock',
    short: 'Speaker Dock',
    category: 'Smart',
    tagline: 'Holds the phone and a smart speaker in one printed base.',
    image: '/images/holders/08-smart-speaker-dock.jpg',
    printMin: 268,
    filamentG: 82,
    materials: ['PETG', 'CF-PLA'],
    defaultMaterial: 'PETG',
    infill: 28,
    useCases: ['Voice assistant desk', 'Bedside music', 'Living-room control'],
    description: 'A ring-shaped speaker cradle beside the phone arm. Vented chamber and a cable tunnel keep the speaker cool and the desk tidy.',
    accent: '#FF5722',
    price: 2499,
    stock: 0,
  },
];

export const PHONE_SIZES = [
  { id: 'compact', label: 'Compact · up to 6.3"', mult: 1.0 },
  { id: 'standard', label: 'Standard · 6.4"–6.7"', mult: 1.04 },
  { id: 'max', label: 'Max · 6.8"+', mult: 1.1 },
];

// Custom ("made to order") holder rules. Every value can be changed here.
export const CUSTOM = {
  base: 699,
  widthMin: 60,
  widthMax: 95,
  widthIncluded: 78,
  perMm: 18,
  addons: { display: 899, speaker: 1199 },
  engraving: 99,
  materialDelta: { 'PLA+': 0, PETG: 120, 'CF-PLA': 260 },
  leadTime: '5–7 working days',
};

export function formatINR(n) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

export function customPrice({ material, widthMm, display, speaker, engraving }) {
  const width = Math.max(0, widthMm - CUSTOM.widthIncluded) * CUSTOM.perMm;
  return (
    CUSTOM.base +
    (CUSTOM.materialDelta[material] ?? 0) +
    width +
    (display ? CUSTOM.addons.display : 0) +
    (speaker ? CUSTOM.addons.speaker : 0) +
    (engraving?.trim() ? CUSTOM.engraving : 0)
  );
}

export function stockStatus(holder) {
  if (holder.stock <= 0) return { label: 'Out of stock', tone: 'out' };
  if (holder.stock <= 5) return { label: `Only ${holder.stock} left`, tone: 'low' };
  return { label: 'In stock', tone: 'in' };
}

// Shape used by the bag: one catalogue product line.
export function catalogLine(holder) {
  return {
    key: `cat:${holder.id}`,
    productId: holder.id,
    name: holder.name,
    unitPrice: holder.price,
    summary: `${holder.defaultMaterial} · ${holder.infill}% infill`,
    maxQty: holder.stock,
    image: holder.image,
  };
}

export const USE_CASE_SHOTS = [
  {
    id: 'coding',
    title: 'Coding & Desk Setup',
    caption: 'Second screen at eye level. Docs on the phone while the IDE stays sharp.',
    image: '/images/in-the-wild/use-case-coding.jpg',
    model: 'Aero-Voronoi Desk Dock',
  },
  {
    id: 'cooking',
    title: 'Hands-Free Cooking',
    caption: 'Recipes stay readable at 45°. Wipe-clean PLA+ surface, no splash-damaged screws.',
    image: '/images/in-the-wild/use-case-cooking.jpg',
    model: 'Ratchet-Gear Tilt Pro',
  },
  {
    id: 'gaming',
    title: 'Gaming & Streaming',
    caption: 'Locked at 62° for a clean camera angle. Acoustic horn adds room for game audio.',
    image: '/images/in-the-wild/use-case-gaming.jpg',
    model: 'Acoustic-Horn Sound Dock',
  },
  {
    id: 'travel',
    title: 'Travel & Flights',
    caption: 'Origami folds flat in a passport pocket. Clamp-Lock holds the tray table.',
    image: '/images/in-the-wild/use-case-travel.jpg',
    model: 'Origami-Fold Pocket Stand',
  },
  {
    id: 'nightstand',
    title: 'Nightstand Charging',
    caption: 'Cable wrapped inside the Stealth Mount. Phone upright for alarms all night.',
    image: '/images/in-the-wild/use-case-nightstand.jpg',
    model: 'Stealth Wall & Bedside Mount',
  },
];

export const PROCESS_STEPS = [
  {
    id: '01',
    title: 'CAD & Ergonomics',
    detail: 'Every holder starts from a phone-body model. We sweep viewing angles and thumb reach, then parametric-model the cradle around real tolerances.',
    metric: '3 phone sizes modeled',
  },
  {
    id: '02',
    title: 'Slicing & Gyroid Infill',
    detail: 'Infill is chosen per load path. Gyroid lattices carry the bending stress in the arms while the grip surfaces stay solid for friction.',
    metric: '12–60% adaptive infill',
  },
  {
    id: '03',
    title: 'FDM Layer Precision',
    detail: 'We print at 0.16 mm layers with tuned flow and cooling. Layers are oriented so the strongest direction carries the phone load.',
    metric: '0.16 mm layer height',
  },
  {
    id: '04',
    title: 'Stress & Grip Testing',
    detail: 'Each design is loaded, cycled and tilted on a rig. Holders pass 10,000 cycles and a heat soak before they ship to a demo table.',
    metric: '15+ stress-tested angles',
  },
];

export const STATS = [
  { value: 100, suffix: '%', label: 'Recyclable PLA+', note: 'Bio-based, compostable under industrial conditions.' },
  { value: 0, suffix: '', label: 'Screws Required', note: 'Print-in-place joints and snap-fit gears.' },
  { value: 45, suffix: ' min', label: 'Avg Print Time', note: 'Measured across the collection on 0.4 mm nozzles.' },
  { value: 15, suffix: '+', label: 'Stress-Tested Angles', note: 'Validated from 15° to 75° on the test rig.' },
];

export function formatMinutes(total) {
  const h = Math.floor(total / 60);
  const m = Math.round(total % 60);
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`;
}
