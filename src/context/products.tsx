import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import type { Product, StorePrice } from '../data/products';
import { getProductDisplayOverride, getProductImageUrl } from '../data/product-images';
import { publishedRegularPrices } from '../data/published-regular-prices';
import { getVerifiedOffers, verifiedOffers } from '../data/verified-offers';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { useLanguage } from './language';

type ProductRow = Pick<Product, 'id' | 'barcode' | 'name' | 'brand' | 'category' | 'amount'> & {
  description?: string | null;
  image_url?: string | null;
};
type PriceReportRow = {
  id: string;
  product_id: string;
  store_name: string;
  price: number;
  regular_price?: number | null;
  created_at: string;
  expires_at: string | null;
  source_url: string | null;
};

type ProductContextValue = {
  products: Product[];
  loading: boolean;
  error: string | null;
};

const ProductContext = createContext<ProductContextValue | null>(null);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      if (!isSupabaseConfigured || !supabase) {
        setProducts(getVerifiedOffers());
        setError(null);
        setLoading(false);
        return;
      }

      const [productResultWithImage, reportResult] = await Promise.all([
        supabase
          .from('products')
          .select('id, barcode, name, brand, category, amount, image_url')
          .order('name'),
        supabase
          .from('price_reports')
          .select('id, product_id, store_name, price, regular_price, created_at, expires_at, source_url')
          .eq('status', 'approved')
          .order('price'),
      ]);

      if (!active) return;
      let productRows: ProductRow[];
      if (productResultWithImage.error && /image_url/i.test(productResultWithImage.error.message)) {
        const fallbackResult = await supabase
          .from('products')
          .select('id, barcode, name, brand, category, amount')
          .order('name');
        if (fallbackResult.error) {
          setProducts(getVerifiedOffers());
          setError(null);
          setLoading(false);
          return;
        }
        productRows = (fallbackResult.data ?? []) as ProductRow[];
      } else if (productResultWithImage.error) {
        setProducts(getVerifiedOffers());
        setError(null);
        setLoading(false);
        return;
      } else {
        productRows = (productResultWithImage.data ?? []) as ProductRow[];
      }
      if (!active) return;
      let reportRows: PriceReportRow[];
      if (reportResult.error && /regular_price/i.test(reportResult.error.message)) {
        const fallbackResult = await supabase
          .from('price_reports')
          .select('id, product_id, store_name, price, created_at, expires_at, source_url')
          .eq('status', 'approved')
          .order('price');
        if (fallbackResult.error) {
          setProducts(getVerifiedOffers());
          setError(null);
          setLoading(false);
          return;
        }
        reportRows = (fallbackResult.data ?? []) as PriceReportRow[];
      } else if (reportResult.error) {
        setProducts(getVerifiedOffers());
        setError(null);
        setLoading(false);
        return;
      } else {
        reportRows = (reportResult.data ?? []) as PriceReportRow[];
      }
      if (!active) return;

      if (productRows.length < verifiedOffers.length || reportRows.length < verifiedOffers.length) {
        setProducts(getVerifiedOffers());
        setError(null);
        setLoading(false);
        return;
      }

      const pricesByProduct = new Map<string, StorePrice[]>();
      for (const report of reportRows) {
        const expiryEnd = report.expires_at ? new Date(`${report.expires_at}T23:59:59`) : null;
        if (expiryEnd && expiryEnd.getTime() < Date.now()) continue;
        const prices = pricesByProduct.get(report.product_id) ?? [];
        prices.push({
          store: report.store_name,
          area: report.source_url
            ? (language === 'sq' ? 'Mitrovicë' : 'Mitrovica')
            : (language === 'sq' ? 'Vendndodhje e raportuar' : 'Reported location'),
          price: Number(report.price),
          regularPrice: report.regular_price === null || report.regular_price === undefined
            ? publishedRegularPrices[report.id]
            : Number(report.regular_price),
          updated: new Date(report.created_at).toLocaleString(language === 'sq' ? 'sq-AL' : 'en-GB'),
          validUntil: report.expires_at ?? undefined,
          sourceUrl: report.source_url ?? undefined,
        });
        pricesByProduct.set(report.product_id, prices);
      }

      setProducts(productRows.map((row) => {
        const displayOverride = getProductDisplayOverride(row);
        const imageUrl = getProductImageUrl(row) ?? row.image_url?.trim();
        return {
          id: row.id,
          barcode: row.barcode,
          name: displayOverride?.name ?? row.name,
          brand: displayOverride?.brand ?? row.brand,
          category: row.category,
          amount: row.amount,
          description: displayOverride?.description ?? row.description ?? null,
          imageUrl: imageUrl?.startsWith('https://') || imageUrl?.startsWith('asset:') ? imageUrl : null,
          prices: pricesByProduct.get(row.id) ?? [],
        };
      }));
      setError(null);
      setLoading(false);
    }

    void loadProducts().catch((loadError: unknown) => {
      if (!active) return;
      setProducts(getVerifiedOffers());
      setError(null);
      setLoading(false);
    });

    return () => { active = false; };
  }, [language]);

  return <ProductContext.Provider value={{ products, loading, error }}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts duhet të përdoret brenda ProductsProvider.');
  return context;
}
