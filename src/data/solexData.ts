import heroChandelierImg from '../assets/images/hero_solex_chandelier_1797248782969.jpg';
import linearBrassImg from '../assets/images/chandelier_linear_brass_1797248784906.jpg';
import crystalCascadeImg from '../assets/images/chandelier_crystal_cascade_1797248784177.jpg';
import smartPanelImg from '../assets/images/electrical_smart_panel_1797248784184.jpg';

export type LuminaireCategory =
  | 'All Luminaires'
  | 'Crystal Grandeur'
  | 'Linear Suspension'
  | 'Sculptural Brass'
  | 'Smart Architectural';

export interface LuminaireItem {
  id: string;
  name: string;
  series: string;
  category: Exclude<LuminaireCategory, 'All Luminaires'>;
  finish: string;
  priceNgn: string;
  dimensions: string;
  kelvin: string;
  cri: string;
  wattage: string;
  lumens: string;
  dimming: string;
  weight: string;
  image?: string;
  schematicVariant?: 'orbital' | 'monolith' | 'cantilever';
  summary: string;
  architecturalNote: string;
}

export interface EngineeringSystem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  specifications: string[];
  compliance: string;
}

export interface CraftStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export interface MaterialSpec {
  id: string;
  name: string;
  origin: string;
  finishTone: string;
  swatchHex: string;
  thermalRating: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  sector: string;
  year: string;
  dropHeight: string;
  loadCapacity: string;
  efficiencyGain: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  projectRef: string;
}

export const WHATSAPP_NUMBER_DISPLAY = '0806 966 0889';
export const WHATSAPP_NUMBER_INTL = '2348069660889';

export const LUMINAIRE_CATEGORIES: LuminaireCategory[] = [
  'All Luminaires',
  'Crystal Grandeur',
  'Linear Suspension',
  'Sculptural Brass',
  'Smart Architectural',
];

export const LUMINAIRES: LuminaireItem[] = [
  {
    id: 'aurelia-tier',
    name: 'Aurelia Tiered Halo',
    series: 'Signature Double-Height Series',
    category: 'Crystal Grandeur',
    finish: 'Brushed Champagne Brass · Optical K9 Crystal',
    priceNgn: '₦4,850,000',
    dimensions: 'Ø 1400mm × H 1850mm',
    kelvin: '2700K Warm Gold',
    cri: 'CRI 97+',
    wattage: '148W High-Efficiency LED',
    lumens: '12,600 lm',
    dimming: 'DALI-2 & 0–10V Zero-Flicker',
    weight: '64 kg (Reinforced Ceiling Plate Included)',
    image: heroChandelierImg,
    summary:
      'Three concentric hand-turned solid brass rings suspended on aircraft-grade stainless cables, cradling precision-cut crystal prisms for expansive double-height salons.',
    architecturalNote:
      'Engineered with concealed remote driver housing so the canopy remains 24mm slim against concrete or gypsum soffits.',
  },
  {
    id: 'solis-linear-8',
    name: 'Solis Linear Cantilever',
    series: 'Dining & Kitchen Architectural Line',
    category: 'Linear Suspension',
    finish: 'Satin Brass · Hand-Blown Triplex Opal Glass',
    priceNgn: '₦1,920,000',
    dimensions: 'L 1800mm × W 140mm × H 920mm',
    kelvin: '2700K – 3000K Tunable',
    cri: 'CRI 96',
    wattage: '68W Constant Current',
    lumens: '5,800 lm',
    dimming: 'Phase-Cut & Smart Scene Ready',
    weight: '18.5 kg',
    image: linearBrassImg,
    summary:
      'Eight vertical hand-blown opal diffusers anchored along a rigid brushed brass spine, delivering glare-free task illumination over limestone dining islands and boardroom tables.',
    architecturalNote:
      'Modular downrod geometry accommodates ceiling heights from 2.8m to 4.6m without visible fastener clutter.',
  },
  {
    id: 'vesper-cascade',
    name: 'Vesper Smoked Cascade',
    series: 'Foyer & Atrium Vertical Series',
    category: 'Crystal Grandeur',
    finish: 'Burnished Oil Bronze · Smoked Lead-Free Crystal',
    priceNgn: '₦6,400,000',
    dimensions: 'W 1150mm × D 1150mm × H 2900mm',
    kelvin: '2400K – 2700K Warm Dim',
    cri: 'CRI 98',
    wattage: '192W Multi-Zone Array',
    lumens: '16,400 lm',
    dimming: 'DALI Dual-Zone (Core + Perimeter)',
    weight: '92 kg (Structural Joist Anchor)',
    image: crystalCascadeImg,
    summary:
      'A dramatic stepped silhouette of smoked faceted crystal blades encased in burnished bronze framing, casting calm refractive patterns across stairwell plasterwork.',
    architecturalNote:
      'Includes independent core and outer curtain circuits so evening ambiance can shift from full reception brilliance to subtle architectural glow.',
  },
  {
    id: 'meridian-orbital',
    name: 'Meridian Dual-Axis Ring',
    series: 'Atelier Minimalist Series',
    category: 'Sculptural Brass',
    finish: 'Unlacquered Satin Brass · Micro-Prismatic Acrylic',
    priceNgn: '₦2,380,000',
    dimensions: 'Ø 1200mm × H 640mm',
    kelvin: '2700K Warm Architectural',
    cri: 'CRI 95+',
    wattage: '84W Continuous Edge LED',
    lumens: '7,100 lm',
    dimming: 'DALI / Casambi Wireless Mesh',
    weight: '22 kg',
    schematicVariant: 'orbital',
    summary:
      'Intersecting twin brass planes balanced in asymmetric tension, emitting uniform 360-degree luminance with zero visible diode hotspots.',
    architecturalNote:
      'Custom CNC-milled brass joints allow on-site tilt calibration up to 18 degrees for sloped or coffered ceilings.',
  },
  {
    id: 'monolith-drop',
    name: 'Monolith Fluted Column',
    series: 'Bedside & Gallery Pendant Series',
    category: 'Sculptural Brass',
    finish: 'Champagne Anodized Brass · Fluted Borosilicate',
    priceNgn: '₦1,150,000',
    dimensions: 'Ø 280mm × H 1400mm',
    kelvin: '2700K',
    cri: 'CRI 97',
    wattage: '36W High-Density COB',
    lumens: '3,100 lm',
    dimming: 'Trailing-Edge & 0–10V',
    weight: '11 kg',
    schematicVariant: 'monolith',
    summary:
      'Precision-extruded brass fins paired with fluted optical borosilicate glass for refined vertical accenting in double-height lounges and private suites.',
    architecturalNote:
      'Available in single drops or clustered triplets sharing one flush architectural canopy.',
  },
  {
    id: 'kinetix-cove-matrix',
    name: 'Kinetix Linear & Scene Matrix',
    series: 'Smart Architectural Integration',
    category: 'Smart Architectural',
    finish: 'Matte Obsidian Anodized Aluminum · Brass Trim',
    priceNgn: '₦2,750,000',
    dimensions: 'Custom Modular Runs (Up to 6.0m Continuous)',
    kelvin: '2200K – 4000K Circadian Tunable',
    cri: 'CRI 98',
    wattage: '24W / Meter',
    lumens: '2,200 lm / Meter',
    dimming: 'KNX / DALI-2 / Keypad Scene Control',
    weight: '3.2 kg / Meter',
    schematicVariant: 'cantilever',
    summary:
      'Seamless plaster-in magnetic track and linear suspension architecture paired with engraved bronze wall keypads for effortless multi-room scene transitions.',
    architecturalNote:
      'Ships pre-addressed and bench-tested by Solex Global electrical engineers for plug-and-commission handover.',
  },
];

export const ENGINEERING_SYSTEMS: EngineeringSystem[] = [
  {
    id: 'smart-dimming',
    index: '01',
    title: 'Smart Lighting & DALI Scene Architecture',
    shortTitle: 'Smart Dimming',
    tagline: 'Zero-flicker circadian dimming from 100% reception brightness down to 0.1% moonlight.',
    description:
      'Conventional phase dimmers cause audible hum and driver failure in luxury chandeliers. Solex Global engineers dedicated DALI-2 and KNX lighting buses paired with engraved anodized bronze wall keypads, allowing effortless architectural scenes without smartphone dependency.',
    metrics: [
      { label: 'Dimming Floor', value: '0.1% Smooth' },
      { label: 'Color Accuracy', value: 'CRI 97+ / R9 > 90' },
      { label: 'Driver Lifespan', value: '65,000 Hours' },
    ],
    specifications: [
      'Flush-mounted solid bronze & obsidian tactile scene keypads',
      'Remote centralized DIN-rail driver cabinets for silent ceiling voids',
      'Automated dusk-to-midnight circadian warmth curves (4000K to 2200K)',
    ],
    compliance: 'IEC 62386 DALI-2 · EN 55015 Flicker-Free Standard',
  },
  {
    id: 'three-phase',
    index: '02',
    title: 'Three-Phase Power Distribution & Load Balancing',
    shortTitle: 'Power Distribution',
    tagline: 'Precision-balanced residential and commercial distribution panels engineered for grid stability.',
    description:
      'High-value lighting and HVAC infrastructure fail first at poorly balanced distribution boards. We design, fabricate, and commission clean-labeled three-phase Schneider and ABB switchgear assemblies with automated phase-failure protection and real-time thermal monitoring.',
    metrics: [
      { label: 'Voltage Tolerance', value: '230V ±1.5%' },
      { label: 'Phase Imbalance', value: '< 3.0% Max' },
      { label: 'Harmonic THD', value: '< 2.0% Clean' },
    ],
    specifications: [
      'Custom copper busbar distribution boards with laser-etched circuit directories',
      'Automatic voltage regulators & phase-sequence protection relays',
      'Dedicated low-noise isolated circuits for chandeliers, audio, and servers',
    ],
    compliance: 'IEC 60364 · NEMSA & SON Certified Installation',
  },
  {
    id: 'hybrid-solar',
    index: '03',
    title: 'Hybrid Solar & Pure-Sine Storage Integration',
    shortTitle: 'Hybrid Power',
    tagline: 'Silent, uninterrupted architectural lighting powered by LiFePO4 storage and pure-sine inverters.',
    description:
      'Generator changeover spikes destroy sensitive LED luminaire drivers. Solex Global integrates seamless sub-10ms UPS-grade hybrid solar and lithium storage banks that keep every chandelier and security circuit illuminated with zero perceptible flicker during grid transitions.',
    metrics: [
      { label: 'Transfer Speed', value: '< 8ms Seamless' },
      { label: 'Battery Chemistry', value: 'LiFePO4 6000 Cycles' },
      { label: 'Sine Purity', value: 'Pure Sine Wave' },
    ],
    specifications: [
      'Tier-1 monocrystalline architectural rooftop arrays with concealed conduit routing',
      'Modular 15 kWh to 120 kWh LiFePO4 rack banks with active BMS telemetry',
      'Smart load-shedding prioritizing architectural lighting & climate zones',
    ],
    compliance: 'IEC 62109 · UN38.3 Battery Safety Certified',
  },
  {
    id: 'concealed-surge',
    index: '04',
    title: 'Surge Suppression & Concealed Architectural Wiring',
    shortTitle: 'Surge & Cabling',
    tagline: 'Type 1+2 lightning arrestors and LSZH copper cabling hidden cleanly inside structural architecture.',
    description:
      'Every fixture we hang is protected from utility surges and tropical lightning transients. Our site teams execute precision first-fix conduit mapping, low-smoke zero-halogen copper runs, and deep-earth grounding below 1.0 Ohm before plastering begins.',
    metrics: [
      { label: 'Surge Arrestor', value: '60kA Type 1+2' },
      { label: 'Earth Resistance', value: '< 0.8 Ohms' },
      { label: 'Cable Spec', value: 'XLPE / LSZH Copper' },
    ],
    specifications: [
      'Pure copper earth pits with chemical soil conditioning & annual impedance testing',
      'Fire-rated Low-Smoke Zero-Halogen (LSZH) architectural conduit cabling',
      'As-built CAD electrical schematic dossier handed over at completion',
    ],
    compliance: 'BS 7671 18th Edition · IEEE Surge Protection',
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    step: '01',
    title: 'Spatial Photometric Audit',
    summary: 'Lux calculation, ceiling load assessment & architectural CAD overlay.',
    detail:
      'Before any wire is pulled or brass ring milled, our lighting engineers model room geometry, stone reflectance, and ceiling joist load capacity to verify exact lumen distribution and suspension clearance.',
  },
  {
    step: '02',
    title: 'Custom Solid Brass & Crystal Fabrication',
    summary: 'CNC-machined rings, hand-brushed patinas & optical K9 crystal sorting.',
    detail:
      'Every chandelier frame is machined from architectural-grade C360 brass, hand-grained for warm satin reflection, and paired with individually inspected prisms free of internal inclusions.',
  },
  {
    step: '03',
    title: 'Certified Electrical & Driver Integration',
    summary: 'Remote silent drivers, DALI addressing & surge-protected circuit termination.',
    detail:
      'We eliminate ceiling clutter by housing high-efficiency drivers inside accessible ventilated panels, terminating every circuit with pure copper ferrules and thermal-verified load protection.',
  },
  {
    step: '04',
    title: 'Laser-Leveled Rigging & Commissioning',
    summary: 'Scaffold hoisting, millimeter cable leveling & evening scene calibration.',
    detail:
      'Our rigging specialists hoist multi-tiered crystal assemblies onto structural steel anchors, level each suspension cable by laser, and tune evening dimming curves on site at dusk.',
  },
];

export const MATERIALS: MaterialSpec[] = [
  {
    id: 'champagne-brass',
    name: 'Brushed Champagne Brass',
    origin: 'C360 Architectural Solid Alloy',
    finishTone: 'Warm satin directional grain with micro-wax seal',
    swatchHex: '#B48A3E',
    thermalRating: 'Up to 110°C Continuous Driver Dissipation',
    description:
      'Milled from solid bar stock rather than hollow plated tubing. Maintains crisp structural rigidity over multi-meter spans without sagging or flaking in coastal humidity.',
  },
  {
    id: 'smoked-crystal',
    name: 'Optical K9 Smoked Crystal',
    origin: 'Precision Ground & Flame-Polished',
    finishTone: 'Subtle warm graphite tint · 1.52 refractive index',
    swatchHex: '#4A4640',
    thermalRating: 'Zero UV yellowing across 20+ years',
    description:
      'Lead-free architectural crystal cut at 32-degree facets to soften harsh LED diodes into calm, warm refractions across stone and plaster walls.',
  },
  {
    id: 'triplex-opal',
    name: 'Hand-Blown Triplex Opal Glass',
    origin: 'Three-Layer Acid-Etched Borosilicate',
    finishTone: 'Matte alabaster diffusion · 92% transmission',
    swatchHex: '#EAE6DD',
    thermalRating: 'Thermal shock resistant borosilicate core',
    description:
      'Triple-layered glass diffuses point sources into an even, velvety glow with zero glare when viewed directly from dining or lounge seating.',
  },
  {
    id: 'obsidian-bronze',
    name: 'Anodized Architectural Bronze',
    origin: 'Electro-Deposited Matte Dark Finish',
    finishTone: 'Deep charcoal-bronze · Anti-fingerprint seal',
    swatchHex: '#23211E',
    thermalRating: 'Marine-grade corrosion resistance ( coastal Lagos )',
    description:
      'Engineered for wall keypads, canopy trims, and linear housings exposed to coastal air, delivering crisp contrast against travertine and limestone walls.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'banana-island',
    title: 'Banana Island Waterfront Villa',
    location: 'Ikoyi, Lagos',
    sector: 'Private Luxury Residence',
    year: '2025',
    dropHeight: '8.4m Atrium',
    loadCapacity: '45 kVA Three-Phase + 30 kWh Solar',
    efficiencyGain: '42% Lower Lighting Load',
    summary:
      'Full architectural lighting specification and turnkey three-phase electrical engineering for a 1,450 sqm waterfront home, anchored by a custom 3.2-meter Aurelia crystal centerpiece and 14-zone bronze keypad dimming.',
    deliverables: [
      'Custom 3.2m tiered brass & crystal atrium chandelier',
      '14-zone DALI-2 keypad control with circadian evening scenes',
      'Silent 30 kWh LiFePO4 hybrid solar backup with <8ms changeover',
    ],
    image: heroChandelierImg,
  },
  {
    id: 'eko-atlantic',
    title: 'Eko Atlantic Sky Penthouse',
    location: 'Victoria Island, Lagos',
    sector: 'High-Rise Residential',
    year: '2025',
    dropHeight: '5.2m Coastal Glass Salon',
    loadCapacity: '60 kVA Isolated Clean Power',
    efficiencyGain: '0.00ms Flicker Index',
    summary:
      'Marine-grade corrosion-resistant linear luminaires and concealed magnetic track lighting integrated seamlessly into acoustic plaster ceilings overlooking the Atlantic.',
    deliverables: [
      'Dual Solis 2.4m linear brass cantilevers over travertine island',
      'Marine-anodized bronze switches and Type 1+2 coastal surge protection',
      'Concealed perimeter architectural cove lighting at 2700K',
    ],
    image: linearBrassImg,
  },
  {
    id: 'vi-private-bank',
    title: 'Victoria Island Private Banking Hall',
    location: 'Victoria Island, Lagos',
    sector: 'Commercial & Hospitality',
    year: '2024',
    dropHeight: '9.6m Double Foyer',
    loadCapacity: '120 kVA Dual-Bus Distribution',
    efficiencyGain: '38% HVAC Thermal Reduction',
    summary:
      'Architectural foyer cascade and full switchgear modernization replacing legacy halogen downlights with high-CRI low-heat Solex LED luminaires and balanced three-phase panels.',
    deliverables: [
      'Bespoke Vesper smoked crystal foyer installation (118 kg structural hoist)',
      'Schneider three-phase switchgear upgrade with harmonic filtering',
      'Automated daylight harvesting across executive boardrooms',
    ],
    image: crystalCascadeImg,
  },
  {
    id: 'maitama-residence',
    title: 'Maitama Diplomatic Residence',
    location: 'Abuja, FCT',
    sector: 'Diplomatic & Estate',
    year: '2025',
    dropHeight: '6.8m Reception Gallery',
    loadCapacity: '80 kVA Redundant Solar-Grid',
    efficiencyGain: '99.98% Power Continuity',
    summary:
      'End-to-end electrical infrastructure, perimeter architectural illumination, and custom solid-brass chandeliers engineered for continuous diplomatic hosting.',
    deliverables: [
      'Custom brass gallery chandeliers & anodized keypad matrix',
      'Deep-earth lightning protection (<0.6 Ohm verified resistance)',
      '24-circuit isolated emergency lighting and security bus',
    ],
    image: smartPanelImg,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before Solex Global stepped in, our previous contractor left unbalanced phases that burned out imported fixtures within months. Solex rebuilt our three-phase distribution board, integrated DALI dimming, and fabricated a four-meter brass chandelier that has run flawlessly for two years.',
    name: 'Arc. Tunde Adeyemi',
    role: 'Principal Partner',
    organization: 'Atelier Adeyemi & Associates, Lagos',
    projectRef: 'Ikoyi Waterfront Commission',
  },
  {
    id: 't2',
    quote:
      'Their team understands both aesthetics and heavy electrical engineering. They calculated ceiling joist loads, hid every transformer cleanly away from the gypsum soffit, and calibrated our evening dining light at dusk so the travertine glows without glare.',
    name: 'Folake Ogunlesi',
    role: 'Managing Director',
    organization: 'Vanguard Private Interiors, Victoria Island',
    projectRef: 'Eko Atlantic Penthouse',
  },
  {
    id: 't3',
    quote:
      'Zero generator flicker, crisp bronze keypads on every limestone wall, and crystal work that feels timeless rather than flashy. Their WhatsApp engineering desk answered our facility team within minutes during final handover.',
    name: 'Engr. Ibrahim Danjuma',
    role: 'Head of Facilities & Capital Projects',
    organization: 'Meridian Capital Towers, Abuja',
    projectRef: 'Executive Reception & Switchgear',
  },
];
