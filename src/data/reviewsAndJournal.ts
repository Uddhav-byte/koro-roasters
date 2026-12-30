import type { JournalEntry, ProductReview } from '@/types/product';

export const REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    productId: 'koro-yirgacheffe',
    author: 'Nadia Takahashi',
    location: 'Seattle, WA',
    rating: 5,
    date: 'Nov 18, 2026',
    title: 'Pure bergamot aroma the moment the bag opens',
    body: 'Brewed at 1:16 on a V60 at 94°C and it cools into straight peach iced tea. Easily the cleanest washed Gedeb I have had all year.',
    verifiedVariant: 'Raw Linen · Whole Bean · 500 g',
  },
  {
    id: 'rev-2',
    productId: 'koro-yirgacheffe',
    author: 'David Okonkwo',
    location: 'London, UK',
    rating: 5,
    date: 'Nov 04, 2026',
    title: 'Balanced floral sweetness without sharp sourness',
    body: 'The 500 g bag arrived five days off roast with clear resting guidance. Even as a modern 1:2.5 turbo shot it sings.',
    verifiedVariant: 'Obsidian Canister · Whole Bean · 500 g',
  },
  {
    id: 'rev-3',
    productId: 'koro-huila-pink',
    author: 'Hannah Lindholm',
    location: 'Portland, OR',
    rating: 5,
    date: 'Dec 02, 2026',
    title: 'Our household daily espresso subscription',
    body: 'Panela sweetness cuts effortlessly through steamed oat milk. Zero channeling once dialed in around 29 seconds.',
    verifiedVariant: 'Obsidian Pouch · Espresso · 1 kg',
  },
  {
    id: 'rev-4',
    productId: 'koro-gooseneck-kettle',
    author: 'Arjun Mehta',
    location: 'Bengaluru, IN',
    rating: 5,
    date: 'Nov 28, 2026',
    title: 'Effortless slow pours and silent PID hold',
    body: 'The handle balance feels noticeably lighter than competing kettles even at 900 ml. Walnut detailing ages warmly on the bar.',
    verifiedVariant: 'Matte Obsidian · 900 ml · 1.12 kg',
  },
  {
    id: 'rev-5',
    productId: 'koro-fluted-dripper',
    author: 'Claire Beaumont',
    location: 'Montreal, CA',
    rating: 5,
    date: 'Nov 12, 2026',
    title: 'Faster drawdowns and heirloom craftsmanship',
    body: 'The matte stoneware holds heat remarkably well. You can feel the subtle hand-thrown ridges every single morning.',
    verifiedVariant: 'Raw Chalk · Size 02 · 720 g',
  },
  {
    id: 'rev-6',
    productId: 'koro-tasting-flight',
    author: 'Marcus Chen',
    location: 'San Francisco, CA',
    rating: 5,
    date: 'Dec 11, 2026',
    title: 'Gifted twice already—packaging feels museum-grade',
    body: 'Tasting the Gedeb beside the Karimikui AA taught me more about washed east African terroir than a dozen random bags.',
    verifiedVariant: 'Signature Trio · Whole Bean · 3 × 150 g',
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j-water',
    issue: 'No. 14',
    title: 'The Quiet Physics of 93°C Pouring Water',
    category: 'Brew Science',
    readTime: '4 min read',
    excerpt:
      'Why water mineral balance and spout laminar flow shift floral clarity more dramatically than grind adjustments.',
    body:
      'Specialty coffee is 98.5% water. Hard water dulls organic acids into flat cardboard, while overly soft water amplifies sharp edges. Aim for 45–65 ppm GH and 25–35 ppm KH. Pair with a steady 5–7 g/s spiral pour from 6 cm above the slurry to keep agitation consistent and prevent astringency at the bottom of your drawdown.',
    image: '/images/hero-pour-over.jpg',
  },
  {
    id: 'j-harvest',
    issue: 'No. 13',
    title: 'Inside the High-Altitude Beds of Gedeb',
    category: 'Origin Notes',
    readTime: '6 min read',
    excerpt:
      'Field notes from our winter cupping table in southern Ethiopia—tracking Brix sugar levels across cool-night harvests.',
    body:
      'At 2,140 meters above sea level, diurnal temperature swings drop below 8°C each night. Cherries ripen nearly three weeks slower than lower-altitude neighbors, concentrating complex malic and citric precursors. Each lot is sorted twice by hand under morning shade before entering cool-water fermentation tanks.',
    image: '/images/editorial-roastery.jpg',
  },
  {
    id: 'j-rest',
    issue: 'No. 12',
    title: 'Why Great Light Roasts Need a Week to Open',
    category: 'Roastery Guide',
    readTime: '3 min read',
    excerpt:
      'Understanding post-roast CO₂ degassing so every single-origin bag peaks right as it reaches your morning brew bar.',
    body:
      'Fresh off the drum, dense washed beans release trapped carbon dioxide that actively repels brew water during the bloom. While dark roasts peak around day four, light Nordic-style filter profiles unfold best between days 7 and 18—when jasmine aromatics settle into silky stone-fruit sweetness.',
    image: '/images/coffee-ethiopia.jpg',
  },
];
