export const SCENT_COLLECTIONS = [
  {
    id: 'woody',
    family: 'Woody',
    title: 'Timber & Temple Resin',
    subtitle: 'Hinoki, vetiver, charred oak & damp moss',
    description:
      'Deep, meditative accords anchored in Japanese cypress, aged cedarwood, and smoky resinous bases.',
    swatch: '#4A3F35',
    bgTint: '#EFE9DF',
    featuredSlug: 'hinoki-cypress-reserve',
    notesCount: '14 Botanical Oils',
  },
  {
    id: 'botanical',
    family: 'Botanical',
    title: 'Orchard & Wild Herb',
    subtitle: 'Green fig sap, bergamot leaf & neroli',
    description:
      'Sun-warmed garden stems, crushed citrus leaves, and crisp herbal infusions tailored for daylight hours.',
    swatch: '#5E6B58',
    bgTint: '#E9EDE4',
    featuredSlug: 'wild-fig-bergamot',
    notesCount: '11 Cold-Pressed Extracts',
  },
  {
    id: 'spiced',
    family: 'Spiced',
    title: 'Warm Hearth & Spice',
    subtitle: 'Toasted cardamom, labdanum & black tea',
    description:
      'Velvety evening blends balanced with dry spices, cured vanilla pod, and crackling cedar wood wicks.',
    swatch: '#B86B35',
    bgTint: '#F4E8DC',
    featuredSlug: 'roasted-cardamom-amber',
    notesCount: '9 Warm Resins',
  },
  {
    id: 'fresh',
    family: 'Fresh',
    title: 'Coastal & Mineral Air',
    subtitle: 'Sea salt spray, white sage & bleached linen',
    description:
      'Breezy, clean mineral compositions that clear the air without synthetic ozonic harshness.',
    swatch: '#6E7F80',
    bgTint: '#E8ECEB',
    featuredSlug: 'sea-salt-driftwood',
    notesCount: '8 Mineral Accords',
  },
];

export const CRAFT_PILLARS = [
  {
    id: 'wax',
    tabLabel: '01 · Botanical Wax Blend',
    title: 'Clean-Burning Coconut-Soy & Apiary Beeswax',
    summary:
      'Every Maison Solène candle is poured without paraffin, petroleum waxes, or mineral stabilizers—yielding a dense, creamy pool with virtually zero soot.',
    metrics: [
      { label: 'Paraffin & Phthalates', value: '0.0%' },
      { label: 'Average Slow Burn', value: '62–68 hrs' },
      { label: 'Wax Cure Window', value: '14 Days' },
    ],
    details: [
      'Organic food-grade coconut and non-GMO US soy wax blended with filtered wildflower beeswax for structural stability.',
      'Each batch cures for two full weeks in temperature-controlled cedar racks so fragrance oils bind molecularly to the wax.',
    ],
  },
  {
    id: 'wicks',
    tabLabel: '02 · Cotton & Wood Wicks',
    title: 'Calibrated Burn Geometry for Every Vessel',
    summary:
      'An oversized wick scorches fragrance oils; an undersized wick tunnels. We test three wick gauges per fragrance oil density before releasing a batch.',
    metrics: [
      { label: 'Lead & Zinc Core', value: 'Zero' },
      { label: 'Cedar Wood Source', value: 'FSC Certified' },
      { label: 'Test Burns / Batch', value: '12 Cycles' },
    ],
    details: [
      'Flat-braided unbleached ring-spun cotton wicks curl gently into the flame tip to self-trim and minimize carbon mushrooming.',
      'Our evening apothecary series uses sustainably harvested crackling cedar wood wicks for an ambient hearth sound.',
    ],
  },
  {
    id: 'botanicals',
    tabLabel: '03 · IFRA Botanicals',
    title: 'Fine Perfumery Grade Oils & Cold-Pressed Essences',
    summary:
      'Formulated in collaboration with botanical perfumers to unfold in distinct top, heart, and base movements across the life of the burn.',
    metrics: [
      { label: 'Fragrance Load', value: '10–12%' },
      { label: 'Cruelty-Free', value: '100%' },
      { label: 'IFRA Compliant', value: '51st Amend.' },
    ],
    details: [
      'Free of parabens, CMRs, reproductive toxins, and synthetic dye colorants.',
      'Cold throw fills a subtle perimeter even unlit; warm throw saturates up to 450 sq ft comfortably without overpowering.',
    ],
  },
  {
    id: 'vessels',
    tabLabel: '04 · Refillable Vessels',
    title: 'Kiln-Fired Stoneware Built for Second Lives',
    summary:
      'When your wax finishes, warm out the remaining 1/4 inch, return for a discounted wax insert, or repurpose your vessel as an espresso cup or planter.',
    metrics: [
      { label: 'Firing Temp', value: '1,240°C' },
      { label: 'Refill Credit', value: '$12 / Vessel' },
      { label: 'Packaging', value: '100% Pulp' },
    ],
    details: [
      'Food-safe lead-free mineral glazes applied by hand in small kiln runs.',
      'Send back 3 clean vessels in our prepaid pulp shipper or drop them at our studio for $36 in studio refill credit.',
    ],
  },
];
