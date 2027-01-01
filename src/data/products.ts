import heroInteriorImg from '../assets/images/hero_nestora_interior_1798800159313.jpg';
import travertineLampImg from '../assets/images/product_travertine_lamp_1798800157853.jpg';
import ceramicVaseImg from '../assets/images/product_ceramic_vase_1798800159580.jpg';
import walnutOrganizerImg from '../assets/images/product_walnut_organizer_1798800159971.jpg';
import linenThrowImg from '../assets/images/product_linen_throw_1798800159587.jpg';
import soyCandleImg from '../assets/images/product_soy_candle_1798800160470.jpg';

import type { CategoryName, Collection, Product } from '../types/store';

export const HERO_IMAGE = heroInteriorImg;

export const PROMO_CODES: Record<string, { discountRate: number; label: string }> = {
  NESTORA10: { discountRate: 0.1, label: '10% off your order' },
  CALM15: { discountRate: 0.15, label: '15% studio welcome' },
};

export const FREE_SHIPPING_THRESHOLD = 150;
export const FLAT_SHIPPING_RATE = 14;

export const CATEGORIES: CategoryName[] = [
  'Minimalist Workspace',
  'Warm Living',
  'Ambient Lighting',
  'Artisan Ceramics',
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'minimalist-workspace',
    name: 'Minimalist Workspace',
    subtitle: 'Quiet tools for deep work',
    description:
      'Solid walnut organizers, weighted stone bookends, and acoustic wool surfaces designed to keep your desk clear and your attention steady.',
    image: walnutOrganizerImg,
    objectPosition: 'center center',
    itemCountLabel: '3 Objects',
  },
  {
    id: 'warm-living',
    name: 'Warm Living',
    subtitle: 'Tactile comfort at rest',
    description:
      'Washed Belgian linen, brushed brass silhouettes, and slow-burning stoneware candles that soften daylight and ground open rooms.',
    image: linenThrowImg,
    objectPosition: 'center center',
    itemCountLabel: '4 Objects',
  },
  {
    id: 'ambient-lighting',
    name: 'Ambient Lighting',
    subtitle: 'Warm illumination, low glare',
    description:
      'Honed travertine lamps, fluted milk-glass pendants, and directional brass fixtures calibrated to flatter evening focus and quiet rest.',
    image: travertineLampImg,
    objectPosition: 'center center',
    itemCountLabel: '4 Objects',
  },
  {
    id: 'artisan-ceramics',
    name: 'Artisan Ceramics',
    subtitle: 'Small-batch wheel-thrown forms',
    description:
      'Matte speckled stoneware vessels, carafes, and tea bowls shaped by independent ceramicists in muted mineral glazes.',
    image: ceramicVaseImg,
    objectPosition: 'center center',
    itemCountLabel: '3 Objects',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'aurelia-travertine-lamp',
    slug: 'aurelia-travertine-lamp',
    name: 'Aurelia Travertine Desk Lamp',
    category: 'Ambient Lighting',
    room: 'Desk',
    price: 245,
    rating: 4.9,
    reviewCount: 128,
    material: 'Travertine',
    dimensions: '24 cm Ø × 42 cm H',
    weight: '3.4 kg',
    shortDescription: 'Honed pale travertine cylinder paired with a pleated ivory linen shade and brushed brass finial.',
    description:
      'Turned from a single block of unfilled Roman travertine, the Aurelia desk lamp diffuses warm, shadow-soft light through its hand-pleated Belgian linen shade. A weighted base and braided linen cord keep the silhouette calm on a writing desk or reading side table.',
    careInstructions: [
      'Dust travertine gently with a dry, soft microfiber cloth.',
      'Clean linen shade with a soft bristle brush or lint roller.',
      'Compatible with E26 / E27 LED bulbs (warm 2700K recommended, bulb included).',
    ],
    origin: 'Crafted in Tivoli & Lisbon',
    stockNote: 'In Stock',
    featured: true,
    image: travertineLampImg,
    variants: [
      { id: 'warm-sand', name: 'Matte Sand', hex: '#D8C7B2' },
      { id: 'sage-linen', name: 'Sage Linen', hex: '#6F7D6E' },
      { id: 'charcoal-shade', name: 'Charcoal', hex: '#383633' },
    ],
    tags: ['lamp', 'lighting', 'desk', 'travertine', 'linen', 'brass'],
  },
  {
    id: 'kori-sculptural-vase-duo',
    slug: 'kori-sculptural-vase-duo',
    name: 'Kōri Sculptural Vase Duo',
    category: 'Artisan Ceramics',
    room: 'Both',
    price: 128,
    rating: 4.8,
    reviewCount: 94,
    material: 'Stoneware',
    dimensions: '16 × 20 cm & 12 × 26 cm',
    weight: '1.9 kg',
    shortDescription: 'Asymmetrical wheel-thrown stoneware pair finished in mineral matte sand and forest sage glazes.',
    description:
      'Each Kōri vessel is thrown on the wheel and finished with fine iron-speckled matte glaze, creating subtle tonal variation from piece to piece. Designed to hold single olive or eucalyptus stems—or stand unadorned as a calm architectural grouping.',
    careInstructions: [
      'Watertight interior glaze suitable for fresh or dried botanicals.',
      'Hand wash gently with lukewarm water and mild soap.',
      'Felt pads affixed underneath to protect wood and stone surfaces.',
    ],
    origin: 'Wheel-thrown in Porto',
    stockNote: 'Small Batch',
    featured: true,
    image: ceramicVaseImg,
    variants: [
      { id: 'sand-sage', name: 'Sand & Sage', hex: '#5D705F', accentHex: '#CEB492' },
      { id: 'raw-ivory', name: 'Raw Ivory', hex: '#E6DFD2' },
      { id: 'deep-charcoal', name: 'Charcoal', hex: '#302F2D' },
    ],
    tags: ['vase', 'ceramic', 'stoneware', 'botanical', 'shelf', 'living'],
  },
  {
    id: 'kanso-walnut-organizer',
    slug: 'kanso-walnut-organizer',
    name: 'Kanso Walnut Desk Organizer',
    category: 'Minimalist Workspace',
    room: 'Desk',
    price: 145,
    rating: 4.9,
    reviewCount: 162,
    material: 'American Walnut',
    dimensions: '34 × 24 × 3.2 cm',
    weight: '1.2 kg',
    shortDescription: 'CNC-milled and hand-sanded solid walnut tray sized for notebooks, pens, and daily desk tools.',
    description:
      'Built to bring immediate visual stillness to the work surface, the Kanso tray divides essentials into four softly radiused wells. Finished in zero-VOC matte hardwax oil that preserves the natural warmth and grain depth of FSC-certified American black walnut.',
    careInstructions: [
      'Wipe with a lightly damp cloth and dry immediately.',
      'Condition annually with beeswax or food-safe mineral wood oil.',
      'Keep out of prolonged direct midday heat to protect natural grain.',
    ],
    origin: 'Milled in Portland, Oregon',
    stockNote: 'In Stock',
    featured: true,
    image: walnutOrganizerImg,
    variants: [
      { id: 'natural-walnut', name: 'Natural Walnut', hex: '#5C4332' },
      { id: 'smoked-oak', name: 'Smoked Oak', hex: '#7C6855' },
      { id: 'sage-inlay', name: 'Charcoal Ash', hex: '#2F2E2C' },
    ],
    tags: ['desk', 'organizer', 'walnut', 'tray', 'workspace', 'office'],
  },
  {
    id: 'flanders-linen-throw',
    slug: 'flanders-linen-throw',
    name: 'Flanders Belgian Linen Throw',
    category: 'Warm Living',
    room: 'Living',
    price: 168,
    rating: 4.9,
    reviewCount: 114,
    material: 'Belgian Linen',
    dimensions: '140 × 200 cm',
    weight: '0.85 kg',
    shortDescription: 'Mid-weight textured Belgian flax throw finished with hand-knotted fringe for year-round layering.',
    description:
      'Woven on slow shuttle looms from long-staple European flax, this airy basketweave throw drapes effortlessly across a sofa arm or reading chair. Pre-washed with natural enzymes for an inviting drape that grows softer with every season.',
    careInstructions: [
      'Machine wash cold on a gentle cycle with mild liquid detergent.',
      'Tumble dry low or lay flat in the shade to maintain weave loft.',
      'No ironing needed; natural linen texture is part of the finish.',
    ],
    origin: 'Woven in Kortrijk, Belgium',
    stockNote: 'In Stock',
    featured: true,
    image: linenThrowImg,
    variants: [
      { id: 'oatmeal-flax', name: 'Oatmeal Flax', hex: '#C7BCAA' },
      { id: 'forest-sage', name: 'Sage', hex: '#4A5D4E' },
      { id: 'warm-clay', name: 'Warm Clay', hex: '#B08968' },
    ],
    tags: ['throw', 'blanket', 'linen', 'living', 'sofa', 'textile'],
  },
  {
    id: 'cedar-fig-stoneware-candle',
    slug: 'cedar-fig-stoneware-candle',
    name: 'Cedar & Fig Stoneware Candle',
    category: 'Warm Living',
    room: 'Both',
    price: 58,
    rating: 4.8,
    reviewCount: 205,
    material: 'Stoneware',
    dimensions: '9 cm Ø × 10.5 cm H · 65 hr burn',
    weight: '0.68 kg',
    shortDescription: 'Wood-wick soy wax candle poured into a reusable speckled ceramic vessel with brushed brass lid.',
    description:
      'Notes of dry Atlas cedar, green fig leaf, and smoked vetiver create a grounding scent profile designed for late-afternoon focus without overwhelming a room. Once finished, rinse the stoneware cup for pencils, espresso, or small stems.',
    careInstructions: [
      'Trim wood wick to 4 mm before each lighting for an even flame.',
      'Burn for 2–3 hours on the first session to set a full melt pool.',
      'Place on a heat-resistant surface away from drafts.',
    ],
    origin: 'Hand-poured in Copenhagen',
    stockNote: 'Best Seller',
    featured: true,
    image: soyCandleImg,
    variants: [
      { id: 'speckled-charcoal', name: 'Charcoal', hex: '#433F3A' },
      { id: 'matte-sand', name: 'Matte Sand', hex: '#D4C7B6' },
      { id: 'sage-vessel', name: 'Sage', hex: '#4A5D4E' },
    ],
    tags: ['candle', 'scent', 'soy', 'stoneware', 'brass', 'gift'],
  },
  {
    id: 'solstice-arched-brass-mirror',
    slug: 'solstice-arched-brass-mirror',
    name: 'Solstice Arched Wall Mirror',
    category: 'Warm Living',
    room: 'Living',
    price: 320,
    rating: 4.9,
    reviewCount: 71,
    material: 'Brushed Brass',
    dimensions: '60 × 92 × 2.5 cm',
    weight: '7.8 kg',
    shortDescription: 'Slender arched wall mirror wrapped in hand-finished brushed brass to amplify natural daylight.',
    description:
      'Proportionally balanced to sit over a credenza, entryway console, or home office wall, the Solstice mirror reflects soft window light deeper into calm interiors. Features low-distortion silver glass and concealed French cleat mounting hardware.',
    careInstructions: [
      'Wipe glass with an ammonia-free glass cleaner and lint-free cloth.',
      'Dust brass frame gently; lacquer-free finish develops subtle patina.',
      'Mounting cleat and anchors included for drywall or plaster.',
    ],
    origin: 'Assembled in Milan',
    stockNote: 'In Stock',
    featured: true,
    artwork: 'arched-mirror',
    variants: [
      { id: 'warm-brass', name: 'Warm Brass', hex: '#B08968', accentHex: '#CFAF8D' },
      { id: 'matte-charcoal', name: 'Charcoal', hex: '#2B2A28', accentHex: '#4A4844' },
      { id: 'sage-steel', name: 'Sage', hex: '#4A5D4E', accentHex: '#718475' },
    ],
    tags: ['mirror', 'wall', 'brass', 'arch', 'living', 'entryway'],
  },
  {
    id: 'marrow-fluted-ceramic-carafe',
    slug: 'marrow-fluted-ceramic-carafe',
    name: 'Marrow Fluted Desk Carafe',
    category: 'Artisan Ceramics',
    room: 'Desk',
    price: 84,
    rating: 4.7,
    reviewCount: 63,
    material: 'Stoneware',
    dimensions: '9.5 cm Ø × 23 cm H · 850 ml',
    weight: '0.72 kg',
    shortDescription: 'Ribbed bedside or desk water carafe with a matching tumbler that doubles as a fitted dust lid.',
    description:
      'Quietly encourages hydration during long work blocks while elevating the edge of your desk. Slip-cast in fine matte stoneware with vertical fluting for an easy grip and a food-safe clear satin interior.',
    careInstructions: [
      'Dishwasher safe on the top rack; hand washing preserves matte glaze.',
      'Avoid abrupt thermal shock from boiling water.',
    ],
    origin: 'Cast in Kyoto',
    stockNote: 'In Stock',
    featured: false,
    artwork: 'fluted-carafe',
    variants: [
      { id: 'matte-sand', name: 'Matte Sand', hex: '#D8CEBE', accentHex: '#EFEAE0' },
      { id: 'forest-sage', name: 'Sage', hex: '#586A5B', accentHex: '#849687' },
      { id: 'deep-charcoal', name: 'Charcoal', hex: '#353431', accentHex: '#5A5853' },
    ],
    tags: ['carafe', 'water', 'ceramic', 'desk', 'bedside', 'stoneware'],
  },
  {
    id: 'sora-travertine-bookends',
    slug: 'sora-travertine-bookends',
    name: 'Sora Travertine Bookends',
    category: 'Minimalist Workspace',
    room: 'Desk',
    price: 96,
    rating: 4.8,
    reviewCount: 82,
    material: 'Travertine',
    dimensions: '11 × 10 × 17 cm (each)',
    weight: '2.9 kg (pair)',
    shortDescription: 'Weighted pair of carved stone arch bookends that anchor reference volumes and design monographs.',
    description:
      'Cut with crisp architectural geometry and soft honed edges, the Sora bookends provide substantial holding weight without cluttering open shelving. Natural mineral veining makes every pair one of a kind.',
    careInstructions: [
      'Wipe clean with a dry cloth; blot any liquid spills immediately.',
      'Avoid acidic cleaners on natural porous stone.',
    ],
    origin: 'Carved in Denizli',
    stockNote: 'In Stock',
    featured: false,
    artwork: 'arch-bookends',
    variants: [
      { id: 'raw-travertine', name: 'Matte Sand', hex: '#D6C6B1', accentHex: '#E8DDCE' },
      { id: 'honed-charcoal', name: 'Charcoal', hex: '#3B3A37', accentHex: '#5A5853' },
      { id: 'terracotta-clay', name: 'Terracotta', hex: '#B08968', accentHex: '#CFAF8D' },
    ],
    tags: ['bookends', 'travertine', 'stone', 'shelf', 'workspace', 'books'],
  },
  {
    id: 'vesper-brass-taper-pair',
    slug: 'vesper-brass-taper-pair',
    name: 'Vesper Brass Taper Holders',
    category: 'Ambient Lighting',
    room: 'Living',
    price: 112,
    rating: 4.8,
    reviewCount: 54,
    material: 'Brushed Brass',
    dimensions: '7 cm Ø × 18 & 23 cm H',
    weight: '0.94 kg (pair)',
    shortDescription: 'Two staggered solid brass taper holders sculpted for calm dining rituals and evening warmth.',
    description:
      'Turned on a precision lathe from solid bar brass with wide weighted bases to catch subtle wax drips. Paired heights create gentle rhythm across a dining table, mantel, or floating console.',
    careInstructions: [
      'Soften dried wax with warm water before wiping clean.',
      'Polish with a soft brass cloth to restore luster, or leave to patina.',
    ],
    origin: 'Turned in Sheffield',
    stockNote: 'Limited Run',
    featured: false,
    artwork: 'brass-tapers',
    variants: [
      { id: 'warm-brass', name: 'Warm Brass', hex: '#B8926A', accentHex: '#DEC09A' },
      { id: 'burnished-bronze', name: 'Bronze', hex: '#6E5641', accentHex: '#9C7F63' },
      { id: 'matte-charcoal', name: 'Charcoal', hex: '#2E2D2B', accentHex: '#52504C' },
    ],
    tags: ['candleholder', 'taper', 'brass', 'dining', 'lighting', 'living'],
  },
  {
    id: 'atelier-wool-desk-mat',
    slug: 'atelier-wool-desk-mat',
    name: 'Atelier Merino Desk Mat',
    category: 'Minimalist Workspace',
    room: 'Desk',
    price: 78,
    rating: 4.9,
    reviewCount: 141,
    material: 'Merino Wool',
    dimensions: '80 × 36 × 0.4 cm',
    weight: '0.46 kg',
    shortDescription: 'Dense 4 mm German merino felt desk mat that dampens acoustic clatter and softens wrist contact.',
    description:
      'A tactile foundation for laptops, keyboards, and fountain pens. Die-cut from 100% natural pressed merino wool with a vegetable-tanned edge accent that lays completely flat right out of its recycled kraft tube.',
    careInstructions: [
      'Spot clean lightly with cool water and mild wool wash.',
      'Brush with a soft garment brush to lift surface dust.',
    ],
    origin: 'Pressed in Bavaria',
    stockNote: 'In Stock',
    featured: false,
    artwork: 'wool-desk-mat',
    variants: [
      { id: 'heather-oatmeal', name: 'Matte Sand', hex: '#C6BEB0', accentHex: '#B08968' },
      { id: 'forest-sage', name: 'Sage', hex: '#4A5D4E', accentHex: '#6F8272' },
      { id: 'deep-charcoal', name: 'Charcoal', hex: '#2F2E2C', accentHex: '#4C4A47' },
    ],
    tags: ['desk mat', 'felt', 'wool', 'workspace', 'acoustic', 'office'],
  },
  {
    id: 'opaline-fluted-pendant',
    slug: 'opaline-fluted-pendant',
    name: 'Opaline Fluted Pendant Light',
    category: 'Ambient Lighting',
    room: 'Both',
    price: 290,
    rating: 4.8,
    reviewCount: 47,
    material: 'Glass & Brass',
    dimensions: '30 cm Ø × 22 cm H · 2 m cord',
    weight: '2.1 kg',
    shortDescription: 'Mouth-blown ribbed opaline glass dome suspended from a solid brushed brass canopy.',
    description:
      'Inspired by quiet Scandinavian libraries, the Opaline pendant delivers even, glare-free radiance above a reading desk or dining nook. Includes an adjustable fabric-braided cord and matching ceiling canopy.',
    careInstructions: [
      'Turn off power and let shade cool before wiping with a dry cloth.',
      'Hardwire installation by a qualified electrician is recommended.',
    ],
    origin: 'Mouth-blown in Bohemia',
    stockNote: 'In Stock',
    featured: false,
    artwork: 'opaline-pendant',
    variants: [
      { id: 'milk-opal', name: 'Milk Opal', hex: '#EFECE3', accentHex: '#B08968' },
      { id: 'warm-amber', name: 'Warm Clay', hex: '#C9A47D', accentHex: '#8E6D4D' },
      { id: 'smoked-glass', name: 'Smoked Charcoal', hex: '#635F5A', accentHex: '#3D3B38' },
    ],
    tags: ['pendant', 'glass', 'lighting', 'ceiling', 'brass', 'dining'],
  },
  {
    id: 'terrace-tea-bowl-set',
    slug: 'terrace-tea-bowl-set',
    name: 'Terrace Stoneware Tea Bowls',
    category: 'Artisan Ceramics',
    room: 'Both',
    price: 92,
    rating: 4.9,
    reviewCount: 88,
    material: 'Stoneware',
    dimensions: '8.5 cm Ø × 7 cm H (set of 3)',
    weight: '0.92 kg',
    shortDescription: 'Trio of tactile handleless tea or matcha bowls resting on a slim chamfered walnut tray.',
    description:
      'Shaped to warm the palms between focused hours at the desk or slow weekend mornings. Unvarnished foot rings show the raw iron-rich clay beneath a velvety mineral glaze.',
    careInstructions: [
      'Bowls are dishwasher safe; wipe walnut tray dry after use.',
      'Natural glaze crazing may appear gracefully over years of tea service.',
    ],
    origin: 'Fired in Mashiko & Kyoto',
    stockNote: 'Small Batch',
    featured: false,
    artwork: 'tea-bowl-set',
    variants: [
      { id: 'moss-sage', name: 'Sage', hex: '#526556', accentHex: '#7A8C7D' },
      { id: 'warm-sand', name: 'Matte Sand', hex: '#D4C3AD', accentHex: '#E8DCCB' },
      { id: 'speckled-bone', name: 'Charcoal', hex: '#3A3835', accentHex: '#595550' },
    ],
    tags: ['tea', 'bowl', 'ceramic', 'stoneware', 'walnut', 'kitchen'],
  },
  {
    id: 'loom-textured-cushion',
    slug: 'loom-textured-cushion',
    name: 'Loom Washed Linen Cushion',
    category: 'Warm Living',
    room: 'Living',
    price: 74,
    rating: 4.7,
    reviewCount: 79,
    material: 'Belgian Linen',
    dimensions: '52 × 52 cm (insert included)',
    weight: '1.1 kg',
    shortDescription: 'Heavyweight slub linen cushion with tailored flanged seam and concealed brass zipper.',
    description:
      'Adds quiet architectural texture to neutral sofas and window seats. Comes paired with a responsibly sourced down-alternative insert engineered to hold its relaxed loft without flattening.',
    careInstructions: [
      'Remove cover and machine wash cold on delicate cycle.',
      'Line dry or tumble dry low; avoid bleach.',
    ],
    origin: 'Sewn in Guimarães',
    stockNote: 'In Stock',
    featured: false,
    artwork: 'linen-cushion',
    variants: [
      { id: 'flax-ivory', name: 'Matte Sand', hex: '#DDD4C5', accentHex: '#C5B9A7' },
      { id: 'forest-sage', name: 'Sage', hex: '#4A5D4E', accentHex: '#687C6C' },
      { id: 'terracotta', name: 'Terracotta', hex: '#B08968', accentHex: '#8E6B4F' },
    ],
    tags: ['cushion', 'pillow', 'linen', 'living', 'sofa', 'textile'],
  },
  {
    id: 'verge-brass-task-sconce',
    slug: 'verge-brass-task-sconce',
    name: 'Verge Pivoting Task Sconce',
    category: 'Ambient Lighting',
    room: 'Desk',
    price: 215,
    rating: 4.8,
    reviewCount: 51,
    material: 'Brushed Brass',
    dimensions: '14 × 24 × 20 cm',
    weight: '1.4 kg',
    shortDescription: 'Wall-mounted articulating cone sconce on a honed travertine backplate for focused reading.',
    description:
      'Frees valuable surface space on compact desks and nightstands by anchoring light to the wall. A smooth ball-joint swivel directs warm focused illumination precisely where you read or sketch.',
    careInstructions: [
      'Dust shade and swivel arm with a dry soft cloth.',
      'Plug-in or hardwire conversion kit included in the box.',
    ],
    origin: 'Engineered in Stockholm',
    stockNote: 'In Stock',
    featured: false,
    artwork: 'brass-sconce',
    variants: [
      { id: 'warm-brass', name: 'Warm Brass', hex: '#B08968', accentHex: '#D5B897' },
      { id: 'forest-sage', name: 'Sage', hex: '#4A5D4E', accentHex: '#6C7F70' },
      { id: 'matte-charcoal', name: 'Charcoal', hex: '#2B2A28', accentHex: '#4E4C48' },
    ],
    tags: ['sconce', 'wall light', 'brass', 'reading', 'desk', 'lighting'],
  },
];

export const MATERIALS = Array.from(new Set(PRODUCTS.map((p) => p.material))).sort();

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.category === product.category ? 2 : a.room === product.room ? 1 : 0;
      const bMatch = b.category === product.category ? 2 : b.room === product.room ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, count);
}
