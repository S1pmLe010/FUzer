export const CATEGORIES = [
  {
    id: 'fashion',
    slug: 'fashion',
    name: 'Fashion',
    tagline: 'Architectural tailoring & noble fibers',
    description:
      'Double-faced cashmere outerwear, fine-gauge knitwear, and sharply cut silhouettes crafted in Milan and Biella.',
    image: '/images/products/fashion-cashmere-overcoat.jpg',
    accentLabel: 'Atelier Apparel',
  },
  {
    id: 'electronics',
    slug: 'electronics',
    name: 'Electronics',
    tagline: 'Precision acoustics & anodized hardware',
    description:
      'Reference-grade wireless listening instruments engineered from bead-blasted aluminum, lambskin, and custom beryllium drivers.',
    image: '/images/products/electronics-reference-headphones.jpg',
    accentLabel: 'Acoustic Instruments',
  },
  {
    id: 'accessories',
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'Mechanical horology & personal objects',
    description:
      'Swiss-calibre chronographs, skeletonized automatics, and heirloom personal adornments finished by hand.',
    image: '/images/products/accessories-emerald-chronograph.jpg',
    accentLabel: 'Fine Horology',
  },
  {
    id: 'home-living',
    slug: 'home-living',
    name: 'Home & Living',
    tagline: 'Mouth-blown crystal & sculptural vessels',
    description:
      'Tactile table architecture, smoked crystal glassware, and weighted vessels designed for serene private interiors.',
    image: '/images/products/home-crystal-decanter-set.jpg',
    accentLabel: 'Interior Objects',
  },
  {
    id: 'beauty',
    slug: 'beauty',
    name: 'Beauty',
    tagline: 'Rare botanical extraits & velvet flacons',
    description:
      'Small-batch extraits de parfum and botanical formulations macerated in Grasse and housed in tactile emerald glass.',
    image: '/images/products/beauty-emerald-parfum.jpg',
    accentLabel: 'Haute Parfumerie',
  },
  {
    id: 'lifestyle',
    slug: 'lifestyle',
    name: 'Lifestyle',
    tagline: 'Full-grain travel leather & expedition gear',
    description:
      'Vegetable-tanned cabin weekenders, architectural holdalls, and solid brass travel hardware built to acquire patina.',
    image: '/images/products/lifestyle-emerald-weekender.jpg',
    accentLabel: 'Grand Tour',
  },
];

export const CATEGORY_MAP = CATEGORIES.reduce((acc, cat) => {
  acc[cat.slug] = cat;
  return acc;
}, {});
