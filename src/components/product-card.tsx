import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getLowestPrice, type Product } from '../data/products';
import { palette } from '../design/tokens';
import { ProductPhoto } from './product-photo';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const lowest = getLowestPrice(product);
  return (
    <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
      <Pressable style={StyleSheet.flatten([styles.card, compact && styles.compact])} accessibilityRole="button">
        <ProductPhoto imageUrl={product.imageUrl} label={`Fotoja e ${product.name}`} />
        <Text numberOfLines={1} style={styles.brand}>{product.brand} · {product.amount}</Text>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        {lowest ? <>
          <View style={styles.priceRow}><Text style={styles.price}>€{lowest.price.toFixed(2)}</Text><Text style={styles.store}>{lowest.store}</Text></View>
          <Text numberOfLines={1} style={styles.location}>{lowest.area}</Text>
        </> : <>
          <Text style={styles.noPrice}>Pa çmime ende</Text>
          <Text style={styles.location}>Çmimet po mblidhen</Text>
        </>}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: palette.white, borderRadius: 20, padding: 11, borderColor: palette.line, borderWidth: 1, marginBottom: 14 },
  compact: { width: 178, marginBottom: 0 },
  brand: { color: palette.muted, fontSize: 10, fontWeight: '600' },
  name: { color: palette.ink, fontSize: 14, lineHeight: 19, fontWeight: '700', marginTop: 4, minHeight: 38 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 9, gap: 5 },
  price: { color: palette.forest, fontSize: 18, fontWeight: '800' }, store: { color: palette.muted, fontSize: 10, fontWeight: '700', flexShrink: 1 },
  noPrice: { color: palette.forest, fontSize: 13, fontWeight: '700', marginTop: 9 },
  location: { color: palette.muted, fontSize: 10, marginTop: 3 },
});
