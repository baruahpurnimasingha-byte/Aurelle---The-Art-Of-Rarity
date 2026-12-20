import type { MediaAssetKey } from './manifest';
import type { CollectionCategory } from './collections';

export interface MasterpieceStudy {
  id: string;
  objectId: string;
  index: string;
  title: string;
  category: CollectionCategory;
  gemstoneSummary: string;
  metalSummary: string;
  editorialNote: string;
  imageKey: MediaAssetKey;
  views: {
    label: string;
    objectPosition: string;
    scale: number;
    caption: string;
  }[];
  conceptualStatus: string;
}

export const MASTERPIECES: MasterpieceStudy[] = [
  {
    id: 'solstice-pear',
    objectId: 'AUR-RNG-001',
    index: '01',
    title: 'Solstice Pear Solitaire',
    category: 'Rings',
    gemstoneSummary: 'Pear-cut white diamond study (conceptual)',
    metalSummary: 'Satin-brushed & mirror platinum study',
    editorialNote:
      'Two asymmetric ribbons sweep upward from an architectural shank to cradle a floating pear silhouette without heavy side galleries, leaving maximum aperture for obsidian shadow and directional light.',
    imageKey: 'heroRing',
    views: [
      {
        label: 'Primary Study',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'Full composition on volcanic obsidian plinth.',
      },
      {
        label: 'Crown Facets',
        objectPosition: '50% 42%',
        scale: 1.85,
        caption: 'Close view of crisp pear-cut table and bezel-tip prong tension.',
      },
      {
        label: 'Brushed Shank',
        objectPosition: '28% 52%',
        scale: 1.9,
        caption: 'Contrasting directional satin grain along the sweeping shoulder.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'vespera-emerald',
    objectId: 'AUR-NCK-011',
    index: '02',
    title: 'Vespera Emerald Collar',
    category: 'Necklaces',
    gemstoneSummary: 'Octagonal green emerald & linear baguette diamond study',
    metalSummary: 'Platinum articulated link chassis',
    editorialNote:
      'A disciplined double-rail collar where crisp linear baguettes channel eye movement inward toward a deep green octagonal chamber, demonstrating how rectilinear structure heightens organic colour.',
    imageKey: 'emeraldNecklace',
    views: [
      {
        label: 'Full Collar',
        objectPosition: '50% 52%',
        scale: 1,
        caption: 'Draped elevation against honed dark charcoal slate.',
      },
      {
        label: 'Central Chamber',
        objectPosition: '42% 62%',
        scale: 2.0,
        caption: 'Macro focus on step-cut emerald table and four-claw frame.',
      },
      {
        label: 'Channel Geometry',
        objectPosition: '68% 48%',
        scale: 1.85,
        caption: 'Continuous calibrated band alternating green depth and clear light.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'caelum-drops',
    objectId: 'AUR-EAR-021',
    index: '03',
    title: 'Caelum Sapphire Drops',
    category: 'Earrings',
    gemstoneSummary: 'Cushion royal blue sapphire & marquise diamond study',
    metalSummary: 'Open white gold filigree architecture',
    editorialNote:
      'Suspended vertically like miniature lanterns, each chandelier pair transitions from a tight pear crest through pierced marquise arches before resolving into saturated cushion stillness.',
    imageKey: 'sapphireEarrings',
    views: [
      {
        label: 'Full Pair',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'Symmetric vertical suspension against midnight gallery field.',
      },
      {
        label: 'Cushion Core',
        objectPosition: '50% 68%',
        scale: 1.85,
        caption: 'Detail of scrolling gallery surround and deep sapphire reflections.',
      },
      {
        label: 'Marquise Lattice',
        objectPosition: '50% 42%',
        scale: 1.9,
        caption: 'Articulated marquise linkages designed for pendulum equilibrium.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'glacier-pendant',
    objectId: 'AUR-PND-042',
    index: '04',
    title: 'Glacier Step Pendant',
    category: 'Pendants',
    gemstoneSummary: 'Emerald-cut glacial aquamarine & micro-pavé bail study',
    metalSummary: 'Platinum open bezel frame',
    editorialNote:
      'An elongated rectangular chamber of cool pale blue hangs weightlessly above dark volcanic stone, allowing crisp internal reflections to cascade downward through parallel step facets.',
    imageKey: 'aquamarinePendant',
    views: [
      {
        label: 'Full Drop',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'Suspended above matte black obsidian plinth.',
      },
      {
        label: 'Step Facets',
        objectPosition: '50% 56%',
        scale: 1.9,
        caption: 'Ice-blue rectilinear chamber catching vertical gallery beam.',
      },
      {
        label: 'Pavé Bail',
        objectPosition: '50% 35%',
        scale: 2.0,
        caption: 'Articulated diamond-set crown connector linking chain to stone.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'nocturne-riviere',
    objectId: 'AUR-BRC-031',
    index: '05',
    title: 'Nocturne Rivière Line',
    category: 'Bracelets',
    gemstoneSummary: 'Continuous round brilliant white diamond line study',
    metalSummary: 'Articulated platinum box-clasp links',
    editorialNote:
      'Arranged in a fluid serpentine curve across polished volcanic mirror glass, every calibrated station reveals identical crisp alignment and concealed flexible joinery.',
    imageKey: 'diamondTennisBracelet',
    views: [
      {
        label: 'Full Curve',
        objectPosition: '50% 54%',
        scale: 1,
        caption: 'S-curve reflection across polished black mirror glass.',
      },
      {
        label: 'Box Clasp',
        objectPosition: '82% 58%',
        scale: 1.95,
        caption: 'Seamless hidden clasp terminating the continuous line.',
      },
      {
        label: 'Bridge Links',
        objectPosition: '32% 58%',
        scale: 1.9,
        caption: 'Low-profile four-claw seats reflecting into obsidian below.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'zenith-tanzanite',
    objectId: 'AUR-RNG-009',
    index: '06',
    title: 'Zenith Trillion Study',
    category: 'Rings',
    gemstoneSummary: 'Trillion-cut blue-violet tanzanite & linear baguettes',
    metalSummary: 'Architectural satin-brushed platinum',
    editorialNote:
      'Three crisp triangular edges lock tightly beneath sculpted V-tip claws, flanked by parallel baguette diamonds bridging twin open gallery struts.',
    imageKey: 'tanzaniteRingMacro',
    views: [
      {
        label: 'Front Macro',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'Full elevation on rough slate revealing pleochroic facets.',
      },
      {
        label: 'Trillion Core',
        objectPosition: '50% 48%',
        scale: 1.85,
        caption: 'Internal indigo-to-violet light convergence.',
      },
      {
        label: 'Baguette Wing',
        objectPosition: '70% 52%',
        scale: 2.0,
        caption: 'Twin channelled baguettes anchoring the split platinum arm.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'helios-starburst',
    objectId: 'AUR-BRH-051',
    index: '07',
    title: 'Helios Ruby Starburst',
    category: 'Brooches',
    gemstoneSummary: 'Crimson oval ruby & radiating gold spire study',
    metalSummary: 'Antique satin-brushed yellow gold',
    editorialNote:
      'Sharp sculpted rays unfold from an intensely saturated crimson heart, exploring relief shadow and warm brushed luster across dark volcanic stone.',
    imageKey: 'rubyStarburstBrooch',
    views: [
      {
        label: 'Full Relief',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'Starburst brooch illuminated across honed obsidian.',
      },
      {
        label: 'Crimson Core',
        objectPosition: '50% 48%',
        scale: 1.9,
        caption: 'Velvet depth of the central ruby bezel and warm light spill.',
      },
      {
        label: 'Satin Rays',
        objectPosition: '72% 45%',
        scale: 1.85,
        caption: 'Directional hand-brushed facets along the outer spires.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'sylvan-cuff',
    objectId: 'AUR-CUF-071',
    index: '08',
    title: 'Sylvan Emerald Cuff',
    category: 'Cuffs',
    gemstoneSummary: 'Step-cut green emeralds in solid architectural band',
    metalSummary: 'Brushed 18k yellow gold study',
    editorialNote:
      'Substantial sculpted gold curves gently around calm botanical green step-cuts—bridging monumentality with quiet organic softness.',
    imageKey: 'emeraldGoldCuff',
    views: [
      {
        label: 'Full Profile',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'Sculpted gold open cuff resting on dark charcoal slate.',
      },
      {
        label: 'Emerald Inlay',
        objectPosition: '50% 44%',
        scale: 1.9,
        caption: 'Close view of crisp flush emerald channels against matte gold.',
      },
      {
        label: 'Terminal Edge',
        objectPosition: '28% 58%',
        scale: 1.85,
        caption: 'Softly chamfered open lip transitioning into brushed shadow.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'mirage-opal',
    objectId: 'AUR-RNG-006',
    index: '09',
    title: 'Mirage Opal Halo',
    category: 'Rings',
    gemstoneSummary: 'High-dome iridescent opal cabochon & diamond halo',
    metalSummary: 'Fine sculptural white gold',
    editorialNote:
      'Floating like mist captured inside glass, the domed cabochon plays cool cyan, peach, and violet light against a feather-fine diamond perimeter.',
    imageKey: 'opalHaloRing',
    views: [
      {
        label: 'Primary Dome',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'High-dome opal surrounded by calibrated diamond halo.',
      },
      {
        label: 'Iridescence',
        objectPosition: '50% 46%',
        scale: 1.95,
        caption: 'Shifting internal veils across the smooth cabochon surface.',
      },
      {
        label: 'Halo Collar',
        objectPosition: '66% 52%',
        scale: 2.0,
        caption: 'Delicate claw gallery lifting the halo off dark stone.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
  {
    id: 'nocturne-parure',
    objectId: 'AUR-SET-091',
    index: '10',
    title: 'Nocturne Sapphire Parure',
    category: 'Jewellery Sets',
    gemstoneSummary: 'Royal blue sapphires & graduated diamond suite',
    metalSummary: 'Articulated platinum ensemble',
    editorialNote:
      'A complete harmonic dialogue: collar, chandelier pair, and central ring composed from one shared geometric cadence of royal blue and crisp silver fire.',
    imageKey: 'diamondSapphireParure',
    views: [
      {
        label: 'Full Ensemble',
        objectPosition: '50% 50%',
        scale: 1,
        caption: 'Complete sapphire and diamond parure on obsidian gallery plinth.',
      },
      {
        label: 'Collar Center',
        objectPosition: '50% 38%',
        scale: 1.85,
        caption: 'Graduated sapphire focal cluster anchored by linear baguettes.',
      },
      {
        label: 'Companion Pair',
        objectPosition: '28% 62%',
        scale: 1.9,
        caption: 'Echoed silhouette across matched drops and solitaire ring.',
      },
    ],
    conceptualStatus: 'Conceptual exhibition piece',
  },
];
