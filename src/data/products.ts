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
  imageUrl: string | null;
  prices: StorePrice[];
};

export const getLowestPrice = (product: Product) =>
  [...product.prices].sort((a, b) => a.price - b.price)[0];
