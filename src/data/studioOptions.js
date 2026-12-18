export const STUDIO_MOODS = [
  {
    id: 'grounding',
    name: 'Grounding & Meditative',
    subtitle: 'Rain-soaked forest, quiet study, slow evening',
    recommendedTop: 'cypress',
    recommendedHeart: 'hinoki',
    recommendedBase: 'vetiver',
  },
  {
    id: 'uplifting',
    name: 'Sunlit & Botanical',
    subtitle: 'Open windows, linen mornings, creative focus',
    recommendedTop: 'bergamot',
    recommendedHeart: 'fig-leaf',
    recommendedBase: 'white-cedar',
  },
  {
    id: 'cozy',
    name: 'Warm & Resinous',
    subtitle: 'Amber glow, spiced tea, rainy night reading',
    recommendedTop: 'cardamom',
    recommendedHeart: 'black-tea',
    recommendedBase: 'sandalwood',
  },
  {
    id: 'serene',
    name: 'Mineral & Coastal',
    subtitle: 'Crisp sea air, bleached stone, bath ritual',
    recommendedTop: 'sea-salt',
    recommendedHeart: 'white-sage',
    recommendedBase: 'driftwood',
  },
];

export const STUDIO_NOTES = {
  top: [
    { id: 'bergamot', name: 'Calabrian Bergamot', profile: 'Bright crisp citrus peel' },
    { id: 'cypress', name: 'Crushed Cypress', profile: 'Cool evergreen needle' },
    { id: 'cardamom', name: 'Toasted Cardamom', profile: 'Aromatic warm spice' },
    { id: 'sea-salt', name: 'Atlantic Sea Salt', profile: 'Airy mineral spray' },
  ],
  heart: [
    { id: 'hinoki', name: 'Japanese Hinoki', profile: 'Clean temple wood' },
    { id: 'fig-leaf', name: 'Wild Fig Leaf', profile: 'Green botanical sap' },
    { id: 'black-tea', name: 'Smoked Black Tea', profile: 'Velvety steeped leaf' },
    { id: 'white-sage', name: 'Coastal White Sage', profile: 'Herbal clarity' },
  ],
  base: [
    { id: 'vetiver', name: 'Haitian Vetiver', profile: 'Earthy damp root' },
    { id: 'sandalwood', name: 'Australian Sandalwood', profile: 'Creamy warm timber' },
    { id: 'white-cedar', name: 'Blonde Cedar', profile: 'Soft dry wood' },
    { id: 'driftwood', name: 'Sunlit Driftwood', profile: 'Pale coastal bark' },
  ],
};

export const STUDIO_VESSELS = [
  {
    id: 'alabaster',
    name: 'Alabaster Matte',
    color: '#EAE2D6',
    rim: '#D6CBB9',
    textDark: true,
    priceDelta: 0,
  },
  {
    id: 'terracotta',
    name: 'Smoked Terracotta',
    color: '#B86B35',
    rim: '#9A5423',
    textDark: false,
    priceDelta: 4,
  },
  {
    id: 'sage',
    name: 'Celadon Sage',
    color: '#5E6B58',
    rim: '#4A5645',
    textDark: false,
    priceDelta: 4,
  },
  {
    id: 'basalt',
    name: 'Midnight Basalt',
    color: '#26211E',
    rim: '#181412',
    textDark: false,
    priceDelta: 6,
  },
];

export const STUDIO_WICKS = [
  {
    id: 'cotton',
    name: 'Braided Organic Cotton',
    desc: 'Silent, steady flame with minimal carbon curl',
    priceDelta: 0,
  },
  {
    id: 'cedar',
    name: 'Crackling Cedar Wood Wick',
    desc: 'Soft hearth crackle and wide warm glow',
    priceDelta: 5,
  },
];

export const STUDIO_SIZES = [
  { id: '8oz', label: '8 oz Atelier Ceramic', burnTime: '42 hrs', basePrice: 38 },
  { id: '12oz', label: '12 oz Signature Vessel', burnTime: '65 hrs', basePrice: 54 },
  { id: '18oz', label: '18 oz Double-Wick Hearth', burnTime: '95 hrs', basePrice: 78 },
];
