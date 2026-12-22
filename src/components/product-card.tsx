import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getLowestPrice, type Product } from '../data/products';
import { palette } from '../design/tokens';
import { ProductPhoto } from './product-photo';
import { useLanguage } from '../context/language';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const lowest = getLowestPrice(product);
  const { language, t } = useLanguage();
  const validUntil = lowest?.validUntil
    ? new Date(`${lowest.validUntil}T12:00:00`).toLocaleDateString(language === 'sq' ? 'sq-AL' : 'en-GB', { day: 'numeric', month: 'short' })
    : null;

  return (
    <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
      <Pressable style={StyleSheet.flatten([styles.card, compact && styles.compact])} accessibilityRole="button">
        <ProductPhoto imageUrl={product.imageUrl} label={t(`Fotoja e ${product.name}`, `Photo of ${product.name}`)} />
        <Text numberOfLines={1} style={styles.brand}>{product.brand ? `${product.brand} · ` : ''}{product.amount}</Text>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        {lowest ? <>
          <View style={styles.priceRow}><Text style={styles.price}>€{lowest.price.toFixed(2)}</Text><Text style={styles.store}>{lowest.store}</Text></View>
          <Text numberOfLines={1} style={styles.location}>{lowest.area}</Text>
          {validUntil && <Text numberOfLines={1} style={styles.validUntil}>{t(`Ofertë deri më ${validUntil}`, `Offer until ${validUntil}`)}</Text>}
        </> : <>
          <Text style={styles.noPrice}>{t('Pa çmime ende', 'No prices yet')}</Text>
          <Text style={styles.location}>{t('Çmimet po mblidhen', 'Prices are being collected')}</Text>
        </>}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: palette.white, borderRadius: 22, padding: 10, borderColor: palette.line, borderWidth: 1, marginBottom: 13 },
  compact: { width: 174, marginBottom: 0 },
  brand: { color: palette.muted, fontSize: 9, fontWeight: '700', marginTop: 1 },
  name: { color: palette.ink, fontSize: 13, lineHeight: 18, fontWeight: '800', marginTop: 5, minHeight: 36 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, gap: 4 },
  price: { color: palette.forest, fontSize: 18, fontWeight: '900', letterSpacing: -0.4 },
  store: { color: palette.muted, fontSize: 9, fontWeight: '700', flexShrink: 1 },
  noPrice: { color: palette.forest, fontSize: 12, fontWeight: '800', marginTop: 8 },
  location: { color: palette.muted, fontSize: 9, marginTop: 3, flexShrink: 1 },
  validUntil: { color: palette.leaf, fontSize: 8, fontWeight: '700', marginTop: 3 },
});
