import type { MediaAssetKey } from './manifest';

export type GemstoneCutStyle =
  | 'brilliant'
  | 'octagonal'
  | 'cushion'
  | 'oval'
  | 'sphere'
  | 'cabochon'
  | 'pear'
  | 'trillion'
  | 'marquise'
  | 'asscher';

export interface GemstoneProfile {
  id: string;
  name: string;
  index: string;
  tagline: string;
  description: string;
  primaryHex: string;
  secondaryHex: string;
  atmosphereBg: string;
  cutStyle: GemstoneCutStyle;
  metalHex: string;
  /** Exact focal position inside looseGemstonesVault image */
  vaultFocal: string;
  vaultZoom: number;
  /** Secondary featured jewellery photograph showing this stone in a piece */
  jewelleryImageKey: MediaAssetKey;
  renderParams: {
    color: number;
    attenuationColor: number;
    roughness: number;
    metalness: number;
    ior: number;
    iridescence: number;
    transmission: number;
    clearcoat: number;
    emissive: number;
    emissiveIntensity: number;
  };
  silhouetteNote: string;
  archiveExamples: string[];
}

export const GEMSTONES: GemstoneProfile[] = [
  {
    id: 'diamond',
    name: 'Diamond',
    index: '01',
    tagline: 'Pure Architecture of Light',
    description:
      'Celebrated in exhibition design for crisp internal reflection and stark neutrality. Facet geometry governs how white light splits into calm silver fire.',
    primaryHex: '#E8E4DC',
    secondaryHex: '#9FA7B5',
    atmosphereBg: '#111214',
    cutStyle: 'brilliant',
    metalHex: '#D8DCE0',
    vaultFocal: '13% 65%',
    vaultZoom: 3.1,
    jewelleryImageKey: 'heroRing',
    renderParams: {
      color: 0xf6f8fc,
      attenuationColor: 0xd9e3f5,
      roughness: 0.02,
      metalness: 0.05,
      ior: 2.38,
      iridescence: 0.85,
      transmission: 0.94,
      clearcoat: 1.0,
      emissive: 0x181c24,
      emissiveIntensity: 0.15,
    },
    silhouetteNote: 'Round brilliant crown with octagonal bezel frame (conceptual 3D cut study)',
    archiveExamples: ['Solstice Pear Solitaire', 'Nocturne Rivière Line', 'Axis Emerald-Cut Band'],
  },
  {
    id: 'emerald',
    name: 'Emerald',
    index: '02',
    tagline: 'Botanical Depth in Step-Cut Form',
    description:
      'Architectural rectangular planes calm the intensity of deep forest green, allowing light to settle inside quiet geometric chambers.',
    primaryHex: '#1F7A52',
    secondaryHex: '#0F3D2A',
    atmosphereBg: '#09140F',
    cutStyle: 'octagonal',
    metalHex: '#D4D6D2',
    vaultFocal: '20% 52%',
    vaultZoom: 3.0,
    jewelleryImageKey: 'emeraldNecklace',
    renderParams: {
      color: 0x1fa368,
      attenuationColor: 0x09472c,
      roughness: 0.06,
      metalness: 0.05,
      ior: 1.58,
      iridescence: 0.12,
      transmission: 0.86,
      clearcoat: 1.0,
      emissive: 0x062618,
      emissiveIntensity: 0.25,
    },
    silhouetteNote: 'Bevelled octagonal step-cut study with four sculptural prongs',
    archiveExamples: ['Vespera Emerald Collar', 'Verdant Gallery Ring', 'Sylvan Step Parure'],
  },
  {
    id: 'sapphire',
    name: 'Sapphire',
    index: '03',
    tagline: 'Velvet Horizon of Midnight Blue',
    description:
      'Balanced between stillness and depth, blue sapphire anchors high-contrast platinum architecture and airy diamond filigree.',
    primaryHex: '#254AA5',
    secondaryHex: '#102154',
    atmosphereBg: '#090E1C',
    cutStyle: 'cushion',
    metalHex: '#DCE1E8',
    vaultFocal: '28% 44%',
    vaultZoom: 3.1,
    jewelleryImageKey: 'sapphireEarrings',
    renderParams: {
      color: 0x2452c7,
      attenuationColor: 0x0c1c57,
      roughness: 0.04,
      metalness: 0.08,
      ior: 1.77,
      iridescence: 0.2,
      transmission: 0.88,
      clearcoat: 1.0,
      emissive: 0x09143d,
      emissiveIntensity: 0.28,
    },
    silhouetteNote: 'Soft-cornered cushion study capturing broad interior flashes',
    archiveExamples: ['Caelum Chandelier Drops', 'Indigo Vault Pendant', 'Meridian Cuff'],
  },
  {
    id: 'ruby',
    name: 'Ruby',
    index: '04',
    tagline: 'Ember Held in Warm Metal',
    description:
      'Crimson depth finds its most resonant contrast beside brushed antique yellow gold, shifting from velvet plum in shadow to bright ember along the table edge.',
    primaryHex: '#A61E37',
    secondaryHex: '#520B19',
    atmosphereBg: '#170A0D',
    cutStyle: 'oval',
    metalHex: '#C7A972',
    vaultFocal: '37% 38%',
    vaultZoom: 3.0,
    jewelleryImageKey: 'rubyStarburstBrooch',
    renderParams: {
      color: 0xc9223f,
      attenuationColor: 0x5c0717,
      roughness: 0.05,
      metalness: 0.06,
      ior: 1.77,
      iridescence: 0.15,
      transmission: 0.86,
      clearcoat: 1.0,
      emissive: 0x3b0510,
      emissiveIntensity: 0.3,
    },
    silhouetteNote: 'Elongated oval facet study paired with warm antique gold collar',
    archiveExamples: ['Helios Starburst Brooch', 'Cinnabar Hinged Cuff', 'Garnetine Suite'],
  },
  {
    id: 'pearl',
    name: 'Pearl',
    index: '05',
    tagline: 'Silent Luster Without Facets',
    description:
      'Unlike cut crystals, pearl responds through diffuse surface orient—layers of soft ivory, warm rose, and quiet silver rolling smoothly across a sphere.',
    primaryHex: '#EAE3D6',
    secondaryHex: '#C5BAB0',
    atmosphereBg: '#141210',
    cutStyle: 'sphere',
    metalHex: '#D8CFC0',
    vaultFocal: '46% 35%',
    vaultZoom: 3.0,
    jewelleryImageKey: 'pearlDiamondCollar',
    renderParams: {
      color: 0xf4ede1,
      attenuationColor: 0xe6d9cc,
      roughness: 0.18,
      metalness: 0.15,
      ior: 1.53,
      iridescence: 0.92,
      transmission: 0.0,
      clearcoat: 0.9,
      emissive: 0x26221c,
      emissiveIntensity: 0.18,
    },
    silhouetteNote: 'Luminous sphere with iridescent nacre sheen simulation',
    archiveExamples: ['Nacre Bandeau Tiara', 'Aureola Pearl Anklet', 'Quiet Tide Drops'],
  },
  {
    id: 'opal',
    name: 'Opal',
    index: '06',
    tagline: 'Iridescent Atmospheric Play',
    description:
      'Framed as a smooth domed cabochon, opal trades sharp geometry for shifting veils of cool mist, pale amber, seafoam, and violet flicker.',
    primaryHex: '#8FB5B8',
    secondaryHex: '#A78EB5',
    atmosphereBg: '#0E1214',
    cutStyle: 'cabochon',
    metalHex: '#C7A972',
    vaultFocal: '55% 36%',
    vaultZoom: 3.0,
    jewelleryImageKey: 'opalHaloRing',
    renderParams: {
      color: 0xdbe6e8,
      attenuationColor: 0x8bb0c4,
      roughness: 0.08,
      metalness: 0.1,
      ior: 1.45,
      iridescence: 1.0,
      transmission: 0.55,
      clearcoat: 1.0,
      emissive: 0x1e2c33,
      emissiveIntensity: 0.25,
    },
    silhouetteNote: 'High-dome cabochon silhouette emphasising iridescence thin-film sheen',
    archiveExamples: ['Mirage Dome Ring', 'Nebula Drop Pendant', 'Prism Horizon Brooch'],
  },
  {
    id: 'amethyst',
    name: 'Amethyst',
    index: '07',
    tagline: 'Twilight Set in Quartz',
    description:
      'Cool violet transparency softens angular gold settings, offering contemplative evening tones ranging from pale lilac to deep aubergine.',
    primaryHex: '#7A54A3',
    secondaryHex: '#3B2057',
    atmosphereBg: '#120D19',
    cutStyle: 'pear',
    metalHex: '#C7A972',
    vaultFocal: '64% 39%',
    vaultZoom: 2.9,
    jewelleryImageKey: 'amethystDropEarrings',
    renderParams: {
      color: 0x8f5cc9,
      attenuationColor: 0x3b1a61,
      roughness: 0.05,
      metalness: 0.04,
      ior: 1.54,
      iridescence: 0.25,
      transmission: 0.89,
      clearcoat: 1.0,
      emissive: 0x220f38,
      emissiveIntensity: 0.24,
    },
    silhouetteNote: 'Tapering pear silhouette resting in an open basket mount',
    archiveExamples: ['Dusk Tear Earrings', 'Vespertine Cuff', 'Lilac Spire Ring'],
  },
  {
    id: 'aquamarine',
    name: 'Aquamarine',
    index: '08',
    tagline: 'Glacial Clarity & Still Water',
    description:
      'Cool, serene, and remarkably open to light, aquamarine gives oversized geometric cuts a crisp architectural weightlessness.',
    primaryHex: '#6AB8C9',
    secondaryHex: '#285F6E',
    atmosphereBg: '#0A1417',
    cutStyle: 'asscher',
    metalHex: '#DFE5E8',
    vaultFocal: '73% 45%',
    vaultZoom: 2.95,
    jewelleryImageKey: 'aquamarinePendant',
    renderParams: {
      color: 0x7cd4e6,
      attenuationColor: 0x276a7a,
      roughness: 0.03,
      metalness: 0.04,
      ior: 1.57,
      iridescence: 0.18,
      transmission: 0.93,
      clearcoat: 1.0,
      emissive: 0x0b2a33,
      emissiveIntensity: 0.2,
    },
    silhouetteNote: 'Square stepped Asscher-inspired study with chamfered corners',
    archiveExamples: ['Glacier Pendant', 'Fjord Step Ring', 'Brine Line Bracelet'],
  },
  {
    id: 'tanzanite',
    name: 'Tanzanite',
    index: '09',
    tagline: 'Blue Turning to Violet',
    description:
      'Known conceptually for shifting colour response as viewing angles change, moving between serene cornflower blue and rich twilight violet.',
    primaryHex: '#5961C4',
    secondaryHex: '#352A75',
    atmosphereBg: '#0E0D1B',
    cutStyle: 'trillion',
    metalHex: '#D8DCE0',
    vaultFocal: '81% 54%',
    vaultZoom: 3.0,
    jewelleryImageKey: 'tanzaniteRingMacro',
    renderParams: {
      color: 0x626be0,
      attenuationColor: 0x33247d,
      roughness: 0.04,
      metalness: 0.06,
      ior: 1.69,
      iridescence: 0.65,
      transmission: 0.88,
      clearcoat: 1.0,
      emissive: 0x1c1747,
      emissiveIntensity: 0.26,
    },
    silhouetteNote: 'Three-sided trillion triangular facet study',
    archiveExamples: ['Zenith Trillion Pendant', 'Twilight Arc Tiara', 'Cobalt Veil Anklet'],
  },
  {
    id: 'tourmaline',
    name: 'Tourmaline',
    index: '10',
    tagline: 'Botanical Warmth & Rose Shadow',
    description:
      'Appearing across serene lagoons and muted rose hues, tourmaline lends elongated marquise and baguette silhouettes an unexpected organic rhythm.',
    primaryHex: '#B86E7A',
    secondaryHex: '#5E2D36',
    atmosphereBg: '#160E10',
    cutStyle: 'marquise',
    metalHex: '#C7A972',
    vaultFocal: '88% 64%',
    vaultZoom: 3.0,
    jewelleryImageKey: 'tourmalineGoldNecklace',
    renderParams: {
      color: 0xc97383,
      attenuationColor: 0x632432,
      roughness: 0.05,
      metalness: 0.05,
      ior: 1.62,
      iridescence: 0.22,
      transmission: 0.87,
      clearcoat: 1.0,
      emissive: 0x2e1017,
      emissiveIntensity: 0.24,
    },
    silhouetteNote: 'Navette marquise geometry emphasising tapered end points',
    archiveExamples: ['Petal Navette Brooch', 'Rosewood Link Bracelet', 'Duskline Necklace'],
  },
];
