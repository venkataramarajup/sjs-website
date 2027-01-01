export interface ServicePillar {
  title: string;
  description: string;
  icon: 'farmer' | 'education' | 'employment' | 'elderly' | 'culture';
}

export interface QualityPromise {
  title: string;
  description: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brandLine: string;
  category: 'chilli' | 'spices';
  badge: string;
  netWeight: string;
  mrp: string;
  shortDesc: string;
  fullDesc: string;
  bestFor: string;
  shelfLife: string;
  fssai: string;
  highlights: string[];
  imageUrl: string;
}

export const SITE_INFO = {
  brandName: 'SJS SHAKTI',
  trustName: 'Sri Jagadambika Charitable Trust (R)',
  foundedYear: '2014',
  motto: 'A blend of devotion and purity in every creation.',
  secondaryQuote: 'Experience the divine touch in every flavor.',
  heroTitle: 'A sacred vision, rooted in service.',
  email: 'sjsshakti@gmail.com',
  primaryPhone: '9448333260',
  primaryPhoneDisplay: '+91 94483 33260',
  secondaryPhone: '7760308180',
  secondaryPhoneDisplay: '+91 77603 08180',
  whatsappNumber: '919448333260',
  fssaiLic: '11221305000064',
  addressLine1: 'Sri Puram, Kampli Road, Kurugodu,',
  addressLine2: 'Bellary Dist., Karnataka - 583116',
  fullAddress: 'Sri Puram, Kampli Road, Kurugodu, Bellary Dist., Karnataka - 583116',
};

export const MISSION_PILLARS: ServicePillar[] = [
  {
    title: 'Farmers Empowerment',
    description:
      'Supporting local farmers directly without exploitation or middlemen, ensuring fair compensation for their hard work and red chilli harvest.',
    icon: 'farmer',
  },
  {
    title: 'Education for Underprivileged Children',
    description:
      'Offering educational resources, school support, and guidance to children from disadvantaged backgrounds to build a brighter future.',
    icon: 'education',
  },
  {
    title: 'Employment Opportunities',
    description:
      'Creating respectable jobs and dignified livelihood opportunities for those in need, with a focus on the poorest individuals lacking shelter.',
    icon: 'employment',
  },
  {
    title: 'Old Age Home',
    description:
      'Establishing a warm, respectful, and caring sanctuary dedicated to the well-being and comfort of elderly community members.',
    icon: 'elderly',
  },
  {
    title: 'Cultural Empowerment',
    description:
      'Promoting timeless Vedic traditions and supporting Gurukula education to preserve and pass on our spiritual and cultural heritage.',
    icon: 'culture',
  },
];

export const TEMPLE_GALLERY = [
  {
    src: 'assets/images/temple-1.jpg',
    caption: 'Traditional Stone Sanctuary Foundation',
  },
  {
    src: 'assets/images/temple-2.jpg',
    caption: 'Carved Shikara & Mandapa Craftsmanship',
  },
  {
    src: 'assets/images/temple-3.jpg',
    caption: 'Sri Jagadambika Devi Temple Complex Surroundings',
  },
];

export const QUALITY_PROMISES: QualityPromise[] = [
  {
    title: 'Freshness You Can Trust',
    description:
      'Our spices are freshly ground upon receiving your order, preserving the vibrant natural aroma and flavor that only freshly milled batches deliver.',
  },
  {
    title: 'Farm-to-Table Integrity',
    description:
      'Directly sourced from Bellary region farmers and selected through meticulous inspection to uphold the highest standards while supporting sustainable agriculture.',
  },
  {
    title: 'Health-Conscious Sourcing',
    description:
      'Our team continuously educates chilli farmers on reducing harmful chemical fertilizers and pesticides so every pinch is safe for your family.',
  },
  {
    title: 'Pure & Authentic Varieties',
    description:
      'We exclusively use open-pollinated (non-hybrid) Kashmiri Byadagi red chilies for deep natural color, rich taste, and consistent authentic quality.',
  },
  {
    title: 'Naturally Sun-Dried Goodness',
    description:
      'Traditional sun-drying preserves natural moisture balance and essential oils, giving every spoonful an unmistakable homemade aroma.',
  },
  {
    title: 'Purity in Every Grain',
    description:
      'Each chilli undergoes advanced stem-removal processing to eliminate adulteration — crafted with zero artificial colors, preservatives, or flavors.',
  },
  {
    title: 'Uncompromised Hygiene Standards',
    description:
      'Continuous quality and hygiene inspections throughout milling and packing ensure FSSAI-compliant safety you can cook with confidently.',
  },
];

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: 'sjs-shakti-st-1kg',
    name: 'SJS Shakti Red Chilli Powder (ST)',
    brandLine: 'SJS Shakti • Karnataka Special',
    category: 'chilli',
    badge: 'Best for Pickles & Daily Use',
    netWeight: '1 kg',
    mrp: '₹600/-',
    shortDesc:
      'Signature homemade Karnataka Special red chilli powder crafted from select sun-dried Byadagi chilies for rich color and balanced heat.',
    fullDesc:
      'SJS Shakti ST Red Chilli Powder is our flagship 1 kg family pack tailored for traditional South Indian pickles as well as everyday cooking. Made from stem-removed, sun-dried, open-pollinated chilies without any artificial colors or preservatives.',
    bestFor: 'Pickles, Sambar, Curries & Daily Cooking',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      '100% Pure Homemade Product — Karnataka Special',
      'Rich natural red color with authentic aroma',
      'Stem-removed chilies with zero artificial flavors or colors',
      'Proceeds support spiritual & charitable activities of SJS Trust (R)',
    ],
    imageUrl: 'assets/images/product-shakti-st-1kg.png',
  },
  {
    id: 'sjs-shakti-500g',
    name: 'SJS Shakti Red Chilli Powder (500g)',
    brandLine: 'SJS Shakti • Karnataka Special',
    category: 'chilli',
    badge: 'Family Pack',
    netWeight: '500 g',
    mrp: '₹300/-',
    shortDesc:
      'Convenient 500g pack of pure homemade red chilli powder delivering vibrant natural color and fresh farm-to-table taste.',
    fullDesc:
      'Freshly milled in hygienic small batches, the 500g SJS Shakti Red Chilli Powder pack is ideal for small families wanting authentic Bellary chilli flavor for pickles, dals, and daily meals.',
    bestFor: 'Pickles & Everyday Kitchen Use',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      'Freshly ground for peak aroma and potency',
      'Directly sourced from Bellary farmers',
      'Zero artificial dyes or fillers',
      'Incl. of all taxes • FSSAI Certified',
    ],
    imageUrl: 'assets/images/product-shakti-500g.png',
  },
  {
    id: 'sjs-shakti-hot',
    name: 'SJS Shakti Red Chilli Powder (HOT)',
    brandLine: 'SJS Shakti • Extra Spicy Edition',
    category: 'chilli',
    badge: 'Extra Spicy (HOT)',
    netWeight: '500 g / 1 kg / Custom',
    mrp: 'Enquire for Price',
    shortDesc:
      'Bold, fiery homemade red chilli powder crafted for spice lovers who crave authentic heat alongside vibrant natural red color.',
    fullDesc:
      'Our HOT edition blends hand-selected sun-dried spicy red chilies to deliver a crisp, clean heat without artificial capsaicin or coloring agents. Perfect for tangy pickles, chutneys, and spicy curries.',
    bestFor: 'Spicy Pickles, Chutneys, Curries & Fries',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      'High-heat natural chilli blend for bold flavor',
      'Customizable spice levels available on bulk orders',
      'Sun-dried & stem-removed for complete purity',
      '100% Vegetarian & Homemade',
    ],
    imageUrl: 'assets/images/product-shakti-hot.png',
  },
  {
    id: 'sjs-nidhi-1kg',
    name: 'SJS Nidhi Red Chilli Powder',
    brandLine: 'SJS Nidhi • Karnataka Special',
    category: 'chilli',
    badge: 'Value 1 kg Pack',
    netWeight: '1 kg',
    mrp: '₹400/-',
    shortDesc:
      'Wholesome everyday homemade red chilli powder offering dependable taste, pure quality, and great value for daily Indian meals.',
    fullDesc:
      'SJS Nidhi Red Chilli Powder brings farm-fresh Bellary red chilies to your kitchen at an accessible everyday price. Hygienically processed by Sri Jagadambika Charitable Trust (R) with fair farmer sourcing.',
    bestFor: 'Daily Curries, Rasam, Gravies & Tadka',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      'Value 1 kg pack at ₹400/- (Incl. of all taxes)',
      'Pure homemade Karnataka Special spice',
      'Farm-direct sourcing empowering local farmers',
      'FSSAI Certified hygienic production',
    ],
    imageUrl: 'assets/images/product-nidhi-1kg.png',
  },
  {
    id: 'sjs-siri-gold',
    name: 'SJS Siri Gold Red Chilli Powder',
    brandLine: 'SJS Siri • Gold Premium',
    category: 'chilli',
    badge: 'Premium Kashmiri Byadagi',
    netWeight: '500 g / 1 kg / Custom',
    mrp: 'Enquire for Price',
    shortDesc:
      'Premium open-pollinated (non-hybrid) Kashmiri Byadagi red chilli powder customized to your preferred spice and color profile.',
    fullDesc:
      'Crafted exclusively from open-pollinated, non-hybrid Kashmiri Byadagi chilies, SJS Siri Gold offers unmatched deep crimson color and subtle aromatic warmth. Freshly ground upon order for maximum freshness.',
    bestFor: 'Signature Pickles, Festive Cooking & Premium Dishes',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      'Exclusively open-pollinated (non-hybrid) Kashmiri Byadagi chilies',
      'Customized spice level & color preference available',
      'Freshly milled upon receiving your order',
      'Zero chemical dyes, zero adulteration',
    ],
    imageUrl: 'assets/images/product-siri-gold.png',
  },
  {
    id: 'sjs-siri-masala',
    name: 'SJS Siri Masala Red Chilli Powder',
    brandLine: 'SJS Siri • Homemade Blend',
    category: 'chilli',
    badge: 'Aromatic Blend',
    netWeight: '500 g / 1 kg',
    mrp: 'Enquire for Price',
    shortDesc:
      'Flavorful homemade masala red chilli powder designed to elevate everyday curries, sabzis, and traditional South Indian gravies.',
    fullDesc:
      'Prepared in small hygienic batches by Sri Jagadambika Charitable Trust (R), SJS Siri Masala Red Chilli Powder delivers rich color and rounded warmth tailored for everyday home cooking.',
    bestFor: 'Curries, Sabzis, Gravies & Masala Dishes',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      'Balanced homemade warmth and aroma',
      'Directly sourced from local farmers',
      '100% pure with no artificial additives',
      'Every purchase supports charitable trust initiatives',
    ],
    imageUrl: 'assets/images/product-masala-chilli.png',
  },
  {
    id: 'sjs-shakti-turmeric',
    name: 'SJS Shakti Turmeric Powder (Haldi)',
    brandLine: 'SJS Shakti • Pure Spices',
    category: 'spices',
    badge: '100% Pure Haldi',
    netWeight: '250 g / 500 g / 1 kg',
    mrp: 'Enquire for Price',
    shortDesc:
      'Naturally golden, aromatic homemade turmeric powder milled from carefully selected sun-dried turmeric rhizomes.',
    fullDesc:
      'SJS Shakti Turmeric Powder retains its natural earthy aroma, golden hue, and traditional wellness properties. Hygienically cleaned and finely ground without artificial yellow colors or starch fillers.',
    bestFor: 'Everyday Cooking, Wellness Drinks & Auspicious Use',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      'Rich natural golden color — zero artificial dye',
      'Finely milled for smooth blending in any dish',
      'Hygienically processed under strict quality checks',
      'Supports SJS Trust temple & community initiatives',
    ],
    imageUrl: 'assets/images/product-turmeric.png',
  },
  {
    id: 'sjs-shakti-coriander',
    name: 'SJS Shakti Coriander Powder (Dhaniya)',
    brandLine: 'SJS Shakti • Pure Spices',
    category: 'spices',
    badge: 'Freshly Milled',
    netWeight: '250 g / 500 g / 1 kg',
    mrp: 'Enquire for Price',
    shortDesc:
      'Fragrant, freshly milled coriander powder made from clean, farm-sourced coriander seeds for authentic home-cooked taste.',
    fullDesc:
      'Ground carefully to lock in its citrusy, warm natural fragrance, SJS Shakti Coriander Powder adds depth and body to curries, sambar, rasam, and spice mixes without any fillers.',
    bestFor: 'Curries, Sambar, Gravies & Spice Mixes',
    shelfLife: 'Best before 18 months from date of packing',
    fssai: '11221305000064',
    highlights: [
      'Freshly ground from carefully cleaned coriander seeds',
      'Natural green-gold hue with rich authentic fragrance',
      'No preservatives, no artificial colors',
      'Manufactured by Sri Jagadambika Charitable Trust (R)',
    ],
    imageUrl: 'assets/images/product-coriander.png',
  },
];
