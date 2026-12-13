export type StorePrice = {
  store: string;
  area: string;
  price: number;
  distanceKm?: number;
  updated: string;
  latitude?: number;
  longitude?: number;
};

export type Product = {
  id: string;
  barcode: string;
  name: string;
  brand: string;
  category: string;
  amount: string;
  emoji: string;
  color: string;
  prices: StorePrice[];
};

// Vetëm ilustrime për katalogun; këtu nuk ruhen çmime ose oferta shembull.
export const productAppearance: Record<string, Pick<Product, 'emoji' | 'color'>> = {
  shampoo: { emoji: '🧴', color: '#E5EBF5' },
  milk: { emoji: '🥛', color: '#E6F1F3' },
  coffee: { emoji: '☕', color: '#F3E8DC' },
  'olive-oil': { emoji: '🫒', color: '#EEF0D9' },
  detergent: { emoji: '🫧', color: '#DFEAF6' },
  pasta: { emoji: '🍝', color: '#F5EAD7' },
};

export const getLowestPrice = (product: Product) =>
  [...product.prices].sort((a, b) => a.price - b.price)[0];
