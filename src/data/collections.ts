import type { MediaAssetKey } from './manifest';

export type CollectionCategory =
  | 'Rings'
  | 'Necklaces'
  | 'Earrings'
  | 'Bracelets'
  | 'Pendants'
  | 'Brooches'
  | 'Tiaras'
  | 'Cuffs'
  | 'Anklets'
  | 'Jewellery Sets';

export interface CollectionWorld {
  id: string;
  index: string;
  category: CollectionCategory;
  title: string;
  subtitle: string;
  description: string;
  imageKey: MediaAssetKey;
  imageFocal?: string;
  accentHex: string;
  pieceCount: number;
}

export const COLLECTION_WORLDS: CollectionWorld[] = [
  {
    id: 'rings',
    index: '01',
    category: 'Rings',
    title: 'Architecture in Miniature',
    subtitle: 'Rings',
    description:
      'Circular tension, cantilevered prongs, and solitary geometry designed to hold light around a single plane of refraction.',
    imageKey: 'heroRing',
    imageFocal: '50% 50%',
    accentHex: '#D8CFC0',
    pieceCount: 10,
  },
  {
    id: 'necklaces',
    index: '02',
    category: 'Necklaces',
    title: 'Fluidity Along the Collar',
    subtitle: 'Necklaces',
    description:
      'Articulated links and step-cut cascades engineered to drape with silent precision while preserving bold structural presence.',
    imageKey: 'emeraldNecklace',
    imageFocal: '48% 58%',
    accentHex: '#2E8A63',
    pieceCount: 10,
  },
  {
    id: 'earrings',
    index: '03',
    category: 'Earrings',
    title: 'Suspended Equilibrium',
    subtitle: 'Earrings',
    description:
      'Paired counterweights of filigree and faceted colour balanced to drift in subtle motion and capture lateral gallery light.',
    imageKey: 'sapphireEarrings',
    imageFocal: '50% 55%',
    accentHex: '#3559B8',
    pieceCount: 10,
  },
  {
    id: 'bracelets',
    index: '04',
    category: 'Bracelets',
    title: 'Continuity in Motion',
    subtitle: 'Bracelets',
    description:
      'Rhythmic chains and flexible rivières uniting concealed clasps with uninterrupted sequences of calibrated stone.',
    imageKey: 'diamondTennisBracelet',
    imageFocal: '50% 54%',
    accentHex: '#C7A972',
    pieceCount: 10,
  },
  {
    id: 'pendants',
    index: '05',
    category: 'Pendants',
    title: 'Singular Focus',
    subtitle: 'Pendants',
    description:
      'Isolated talismans and architectural drops suspended from whisper-fine bezels so the central stone commands empty space.',
    imageKey: 'aquamarinePendant',
    imageFocal: '50% 50%',
    accentHex: '#4E9EB3',
    pieceCount: 10,
  },
  {
    id: 'brooches',
    index: '06',
    category: 'Brooches',
    title: 'Pure Sculpture',
    subtitle: 'Brooches',
    description:
      'Unbound by the anatomy of wrist or finger, brooches behave as miniature reliefs—sunbursts, botanical geometry, and sharp symmetry.',
    imageKey: 'rubyStarburstBrooch',
    imageFocal: '50% 50%',
    accentHex: '#A62D41',
    pieceCount: 10,
  },
  {
    id: 'tiaras',
    index: '07',
    category: 'Tiaras',
    title: 'Crowning Geometry',
    subtitle: 'Tiaras',
    description:
      'Arched spans of pavé ribbons and orient pearls conceived as ceremonial architecture rather than ornament.',
    imageKey: 'pearlTiaraSet',
    imageFocal: '42% 48%',
    accentHex: '#EAE5DA',
    pieceCount: 10,
  },
  {
    id: 'cuffs',
    index: '08',
    category: 'Cuffs',
    title: 'Sculpted Metal & Stone',
    subtitle: 'Cuffs',
    description:
      'Substantial hinged collars and open sculptural bands pairing satin-brushed warmth with saturated cabochon and cushion centres.',
    imageKey: 'emeraldGoldCuff',
    imageFocal: '50% 50%',
    accentHex: '#2E8A63',
    pieceCount: 10,
  },
  {
    id: 'anklets',
    index: '09',
    category: 'Anklets',
    title: 'Delicate Cadence',
    subtitle: 'Anklets',
    description:
      'Measured intervals of fine chainwork, bezel drops, and understated luminous opals composed for weightless movement.',
    imageKey: 'opalAmethystAnklet',
    imageFocal: '50% 56%',
    accentHex: '#7A67B8',
    pieceCount: 10,
  },
  {
    id: 'sets',
    index: '10',
    category: 'Jewellery Sets',
    title: 'Harmonised Parures',
    subtitle: 'Jewellery Sets',
    description:
      'Conversational suites where necklace, drop, and band share a single geometric vocabulary and tonal register.',
    imageKey: 'diamondSapphireParure',
    imageFocal: '50% 50%',
    accentHex: '#426CD4',
    pieceCount: 10,
  },
];
