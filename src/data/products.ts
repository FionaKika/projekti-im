export type StorePrice = {
  store: string;
  area: string;
  price: number;
  regularPrice?: number;
  distanceKm?: number;
  updated: string;
  validUntil?: string;
  sourceUrl?: string;
};

export type Product = {
  id: string;
  barcode: string | null;
  name: string;
  brand: string;
  category: string;
  amount: string;
  description?: string | null;
  imageUrl: string | null;
  prices: StorePrice[];
};

export const getLowestPrice = (product: Product) =>
  [...product.prices].sort((a, b) => a.price - b.price)[0];
