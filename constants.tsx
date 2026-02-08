
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Eco-Trek V2 Boots',
    description: '100% recycled polyester upper with natural rubber soles.',
    price: 189.99,
    category: 'Footwear',
    image: 'https://picsum.photos/seed/boots/600/600',
    rating: 4.8,
    ecoScore: 95
  },
  {
    id: 'p2',
    name: 'Solar-Lite 2-Person Tent',
    description: 'Ultra-lightweight tent with integrated solar charging fabric.',
    price: 349.00,
    category: 'Tents',
    image: 'https://picsum.photos/seed/tent/600/600',
    rating: 4.9,
    ecoScore: 88
  },
  {
    id: 'p3',
    name: 'Merino Peak Baselayer',
    description: 'Ethically sourced Merino wool for superior temperature control.',
    price: 85.00,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/shirt/600/600',
    rating: 4.7,
    ecoScore: 92
  },
  {
    id: 'p4',
    name: 'Verdant 45L Backpack',
    description: 'Constructed from ocean-bound plastic waste. Ergonomic fit.',
    price: 155.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/pack/600/600',
    rating: 4.6,
    ecoScore: 98
  },
  {
    id: 'p5',
    name: 'Bamboo Trail Flask',
    description: 'Vacuum insulated stainless steel with a bamboo exterior.',
    price: 32.50,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/flask/600/600',
    rating: 4.5,
    ecoScore: 90
  },
  {
    id: 'p6',
    name: 'Recycled Down Puffer',
    description: 'Reclaimed down insulation with a PFC-free water repellent finish.',
    price: 210.00,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/puffer/600/600',
    rating: 4.9,
    ecoScore: 94
  }
];

export const THEME = {
  accent: 'orange-500',
  primary: 'emerald-600',
  primaryDark: 'emerald-800',
  secondary: 'emerald-50',
};
