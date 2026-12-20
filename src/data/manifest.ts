/**
 * Central Image & Visual Asset Manifest for AURELLE — The Art of Rarity.
 *
 * Every photographic asset is a locally bundled, generated museum still-life
 * inspected for subject purity: strictly jewellery and gemstones only, with
 * zero human models, faces, hands, or lifestyle interiors.
 */

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  aspectRatio: '16:9' | '4:3' | '3:4' | '1:1';
  subject: string;
  caption: string;
  defaultFocal?: string;
}

export const MEDIA_MANIFEST = {
  heroRing: {
    id: 'AUR-MEDIA-01',
    src: '/src/assets/images/hero_diamond_ring_1797772465071.jpg',
    alt: 'Sculptural platinum solitaire ring featuring a pear-cut white diamond suspended over dark volcanic obsidian stone',
    aspectRatio: '16:9',
    subject: 'Rings · Pear-cut Diamond Solitaire',
    caption: 'Fig. 01 — Conceptual study in platinum and pear-cut diamond on honed volcanic obsidian.',
    defaultFocal: '50% 50%',
  },
  emeraldNecklace: {
    id: 'AUR-MEDIA-02',
    src: '/src/assets/images/emerald_necklace_1797772466160.jpg',
    alt: 'Octagonal green emerald and baguette diamond collar necklace displayed on a dark charcoal honed slate plinth',
    aspectRatio: '4:3',
    subject: 'Necklaces · Emerald & Diamond Collar',
    caption: 'Fig. 02 — Articulated collar study featuring a step-cut green emerald framed by linear baguettes.',
    defaultFocal: '50% 52%',
  },
  sapphireEarrings: {
    id: 'AUR-MEDIA-03',
    src: '/src/assets/images/sapphire_earrings_1797772467538.jpg',
    alt: 'Pair of deep royal blue cushion-cut sapphire and marquise diamond chandelier drop earrings suspended against a dark charcoal gallery backdrop',
    aspectRatio: '3:4',
    subject: 'Earrings · Sapphire Chandelier Drops',
    caption: 'Fig. 03 — Suspended chandelier pair exploring open filigree balance and deep sapphire saturation.',
    defaultFocal: '50% 55%',
  },
  rubyCuffBrooch: {
    id: 'AUR-MEDIA-04',
    src: '/src/assets/images/ruby_cuff_brooch_1797772463731.jpg',
    alt: 'Crimson ruby and brushed antique gold sculptural cuff bracelet beside a geometric starburst ruby brooch on dark travertine stone',
    aspectRatio: '4:3',
    subject: 'Cuffs & Brooches · Ruby & Brushed Gold',
    caption: 'Fig. 04 — Hinged cuff and radiant starburst brooch studying satin-finished warm gold beside crimson facets.',
    defaultFocal: '50% 50%',
  },
  pearlTiaraSet: {
    id: 'AUR-MEDIA-05',
    src: '/src/assets/images/pearl_tiara_set_1797772467760.jpg',
    alt: 'Architectural luminous white pearl and diamond bandeau tiara beside a delicate diamond riviere bracelet on a dark matte charcoal plinth',
    aspectRatio: '16:9',
    subject: 'Tiaras & Sets · Pearl Bandeau & Riviere',
    caption: 'Fig. 05 — Bandeau silhouette set with luminous white pearls and tapering baguette arches alongside a riviere.',
    defaultFocal: '45% 48%',
  },
  macroCraftsmanship: {
    id: 'AUR-MEDIA-06',
    src: '/src/assets/images/macro_craftsmanship_1797772467862.jpg',
    alt: 'Extreme macro view of micro-pavé diamond halo, sculpted platinum claw prongs, hand-engraved gold scrollwork, and a loose faceted blue sapphire on dark slate',
    aspectRatio: '16:9',
    subject: 'Craftsmanship · Setting & Engraving Macro',
    caption: 'Fig. 06 — Macro study showing sculpted claw prongs, micro-pavé bead work, engraved gold, and loose sapphire.',
    defaultFocal: '46% 50%',
  },
  aquamarinePendant: {
    id: 'AUR-MEDIA-07',
    src: '/src/assets/images/aquamarine_pendant_1797772981872.jpg',
    alt: 'Sculptural emerald-cut glacial blue aquamarine and diamond drop pendant hanging from a delicate platinum chain above a black obsidian plinth',
    aspectRatio: '3:4',
    subject: 'Pendants · Aquamarine Step-Cut Drop',
    caption: 'Fig. 07 — Glacial emerald-cut aquamarine pendant suspended over obsidian with platinum micro-pavé bail.',
    defaultFocal: '50% 50%',
  },
  opalAmethystAnklet: {
    id: 'AUR-MEDIA-08',
    src: '/src/assets/images/opal_amethyst_anklet_1797772985518.jpg',
    alt: 'Delicate champagne gold chain anklet featuring iridescent opal cabochons and violet amethyst pear drops draped across dark honed basalt stone',
    aspectRatio: '4:3',
    subject: 'Anklets · Opal & Amethyst Gold Chain',
    caption: 'Fig. 08 — Fine champagne gold chain anklet punctuated with glowing opal cabochons and amethyst teardrops.',
    defaultFocal: '50% 58%',
  },
  diamondTennisBracelet: {
    id: 'AUR-MEDIA-09',
    src: '/src/assets/images/diamond_tennis_bracelet_1797772984071.jpg',
    alt: 'Luminous articulated platinum diamond riviere tennis bracelet curved gracefully across polished black volcanic mirror glass',
    aspectRatio: '16:9',
    subject: 'Bracelets · Platinum Diamond Riviere',
    caption: 'Fig. 09 — Continuous S-curve diamond rivière reflecting across polished black volcanic glass.',
    defaultFocal: '50% 55%',
  },
  tanzaniteRingMacro: {
    id: 'AUR-MEDIA-10',
    src: '/src/assets/images/tanzanite_ring_macro_1797772983557.jpg',
    alt: 'Extreme macro photography of a vivid blue-violet trillion-cut tanzanite and baguette diamond platinum ring perched on dark slate',
    aspectRatio: '1:1',
    subject: 'Rings · Trillion Tanzanite Architecture',
    caption: 'Fig. 10 — Architectural trillion-cut tanzanite ring flanked by crisp linear baguette shoulders.',
    defaultFocal: '50% 50%',
  },
  tourmalineGoldNecklace: {
    id: 'AUR-MEDIA-11',
    src: '/src/assets/images/tourmaline_gold_necklace_1797772985524.jpg',
    alt: 'Sculpted brushed yellow gold and rose-pink marquise tourmaline necklace interwoven with white pearls over dark travertine stone',
    aspectRatio: '4:3',
    subject: 'Necklaces & Sets · Tourmaline & Pearl Gold',
    caption: 'Fig. 11 — Intertwined brushed gold necklace combining rose marquise tourmalines and luminous white pearls.',
    defaultFocal: '52% 48%',
  },
  looseGemstonesVault: {
    id: 'AUR-MEDIA-12',
    src: '/src/assets/images/loose_gemstones_vault_1797772985882.jpg',
    alt: 'Overhead museum flatlay of ten loose gemstones arranged in a clean arc on black velvet slate: diamond, emerald, sapphire, ruby, pearl, opal, amethyst, aquamarine, tanzanite, and tourmaline',
    aspectRatio: '16:9',
    subject: 'Gemstones · Ten Loose Specimen Arc',
    caption: 'Fig. 12 — Curated arc of ten loose gemstone studies illuminated under focused gallery beams.',
    defaultFocal: '50% 48%',
  },
  rubyStarburstBrooch: {
    id: 'AUR-MEDIA-13',
    src: '/src/assets/images/ruby_starburst_brooch_1797773770314.jpg',
    alt: 'Sculptural crimson ruby and antique brushed yellow gold starburst brooch displayed on honed dark volcanic stone',
    aspectRatio: '4:3',
    subject: 'Brooches · Crimson Ruby Starburst',
    caption: 'Fig. 13 — Radiating satin gold rays converging around a saturated crimson ruby heart.',
    defaultFocal: '50% 50%',
  },
  emeraldGoldCuff: {
    id: 'AUR-MEDIA-14',
    src: '/src/assets/images/emerald_gold_cuff_1797773770506.jpg',
    alt: 'Substantial sculptural brushed yellow gold open cuff bracelet set with step-cut green emeralds on dark charcoal slate',
    aspectRatio: '4:3',
    subject: 'Cuffs · Emerald & Brushed Gold',
    caption: 'Fig. 14 — Open architectural gold cuff inlaid with deep botanical step-cut emeralds.',
    defaultFocal: '50% 50%',
  },
  amethystDropEarrings: {
    id: 'AUR-MEDIA-15',
    src: '/src/assets/images/amethyst_drop_earrings_1797773770578.jpg',
    alt: 'Pair of suspended violet pear-cut amethyst and delicate rose gold drop earrings illuminated against obsidian shadow',
    aspectRatio: '3:4',
    subject: 'Earrings · Violet Amethyst Pear Drops',
    caption: 'Fig. 15 — Twilight violet pear drops suspended from whisper-fine rose gold filaments.',
    defaultFocal: '50% 52%',
  },
  opalHaloRing: {
    id: 'AUR-MEDIA-16',
    src: '/src/assets/images/opal_halo_ring_1797773770619.jpg',
    alt: 'Iridescent high-dome cabochon opal ring encircled by a fine white diamond halo resting on dark honed stone',
    aspectRatio: '1:1',
    subject: 'Rings · Iridescent Opal Halo',
    caption: 'Fig. 16 — Luminous opal cabochon shimmering inside a delicate halo of calibrated brilliance.',
    defaultFocal: '50% 50%',
  },
  pearlDiamondCollar: {
    id: 'AUR-MEDIA-17',
    src: '/src/assets/images/pearl_diamond_collar_1797773771791.jpg',
    alt: 'Sculptural multi-strand luminous white pearl and baguette diamond collar necklace arranged on dark slate plinth',
    aspectRatio: '4:3',
    subject: 'Necklaces · Pearl & Diamond Collar',
    caption: 'Fig. 17 — Layered nacre orient interlaced with crisp geometric diamond bars.',
    defaultFocal: '50% 48%',
  },
  diamondSapphireParure: {
    id: 'AUR-MEDIA-18',
    src: '/src/assets/images/diamond_sapphire_parure_1797773770880.jpg',
    alt: 'Complete royal blue sapphire and white diamond haute jewellery parure featuring necklace, earrings, and ring on dark obsidian gallery plinth',
    aspectRatio: '16:9',
    subject: 'Jewellery Sets · Sapphire & Diamond Parure',
    caption: 'Fig. 18 — Harmonised suite uniting collar, chandelier drops, and solitaire in royal blue.',
    defaultFocal: '50% 50%',
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof MEDIA_MANIFEST;

export const OPENING_SLIDESHOW_KEYS: MediaAssetKey[] = [
  'heroRing',
  'diamondSapphireParure',
  'emeraldGoldCuff',
  'pearlDiamondCollar',
  'opalHaloRing',
  'rubyStarburstBrooch',
];

export const CINEMA_REEL_KEYS: {
  key: MediaAssetKey;
  title: string;
  subtitle: string;
  category: string;
  mask: 'flow-arch' | 'flow-oval' | 'flow-soft' | 'flow-dome' | 'flow-soft-alt';
  accent: string;
  archiveId: string;
}[] = [
  {
    key: 'heroRing',
    title: 'Solstice Pear',
    subtitle: 'Diamond · Platinum',
    category: 'Rings',
    mask: 'flow-oval',
    accent: '#D8CFC0',
    archiveId: 'AUR-RNG-001',
  },
  {
    key: 'emeraldNecklace',
    title: 'Vespera Collar',
    subtitle: 'Emerald · Baguettes',
    category: 'Necklaces',
    mask: 'flow-arch',
    accent: '#2E8A63',
    archiveId: 'AUR-NCK-011',
  },
  {
    key: 'sapphireEarrings',
    title: 'Caelum Drops',
    subtitle: 'Sapphire · Filigree',
    category: 'Earrings',
    mask: 'flow-dome',
    accent: '#3B64CC',
    archiveId: 'AUR-EAR-021',
  },
  {
    key: 'rubyStarburstBrooch',
    title: 'Helios Starburst',
    subtitle: 'Ruby · Antique Gold',
    category: 'Brooches',
    mask: 'flow-soft',
    accent: '#B43248',
    archiveId: 'AUR-BRH-051',
  },
  {
    key: 'pearlDiamondCollar',
    title: 'Nacre Cascade',
    subtitle: 'South Sea Pearl · Diamond',
    category: 'Necklaces',
    mask: 'flow-soft-alt',
    accent: '#E8E0D2',
    archiveId: 'AUR-NCK-015',
  },
  {
    key: 'emeraldGoldCuff',
    title: 'Sylvan Sculpt',
    subtitle: 'Emerald · Brushed Gold',
    category: 'Cuffs',
    mask: 'flow-oval',
    accent: '#2E8A63',
    archiveId: 'AUR-CUF-071',
  },
  {
    key: 'aquamarinePendant',
    title: 'Glacier Drop',
    subtitle: 'Aquamarine · Platinum',
    category: 'Pendants',
    mask: 'flow-arch',
    accent: '#5DB0C4',
    archiveId: 'AUR-PND-042',
  },
  {
    key: 'opalHaloRing',
    title: 'Mirage Dome',
    subtitle: 'Opal Cabochon · Halo',
    category: 'Rings',
    mask: 'flow-dome',
    accent: '#91B8BC',
    archiveId: 'AUR-RNG-006',
  },
  {
    key: 'amethystDropEarrings',
    title: 'Dusk Pendulums',
    subtitle: 'Amethyst · Rose Gold',
    category: 'Earrings',
    mask: 'flow-soft',
    accent: '#8860BA',
    archiveId: 'AUR-EAR-027',
  },
  {
    key: 'diamondTennisBracelet',
    title: 'Nocturne Rivière',
    subtitle: 'Calibrated Diamonds',
    category: 'Bracelets',
    mask: 'flow-soft-alt',
    accent: '#D2C2A3',
    archiveId: 'AUR-BRC-031',
  },
  {
    key: 'pearlTiaraSet',
    title: 'Aureola Bandeau',
    subtitle: 'Pearl · Baguette Arch',
    category: 'Tiaras',
    mask: 'flow-arch',
    accent: '#EAE5DA',
    archiveId: 'AUR-TIA-061',
  },
  {
    key: 'diamondSapphireParure',
    title: 'Nocturne Parure',
    subtitle: 'Sapphire · Diamond Suite',
    category: 'Jewellery Sets',
    mask: 'flow-oval',
    accent: '#426CD4',
    archiveId: 'AUR-SET-091',
  },
];

export const MARQUEE_GALLERY_KEYS: MediaAssetKey[] = [
  'heroRing',
  'emeraldNecklace',
  'sapphireEarrings',
  'rubyStarburstBrooch',
  'emeraldGoldCuff',
  'amethystDropEarrings',
  'opalHaloRing',
  'pearlDiamondCollar',
  'diamondSapphireParure',
  'aquamarinePendant',
  'diamondTennisBracelet',
  'tanzaniteRingMacro',
  'tourmalineGoldNecklace',
  'pearlTiaraSet',
  'opalAmethystAnklet',
  'rubyCuffBrooch',
  'macroCraftsmanship',
  'looseGemstonesVault',
];
