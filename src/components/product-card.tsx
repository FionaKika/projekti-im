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
        <Text numberOfLines={1} style={styles.brand}>{product.brand} <Text style={styles.separator}>·</Text> {product.amount}</Text>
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
  card: { width: '48%', backgroundColor: palette.white, borderRadius: 22, padding: 10, borderColor: palette.line, borderWidth: 1, marginBottom: 13 },
  compact: { width: 174, marginBottom: 0 },
  brand: { color: palette.muted, fontSize: 9, fontWeight: '700', marginTop: 1 },
  separator: { color: '#A7B2A7' },
  name: { color: palette.ink, fontSize: 13, lineHeight: 18, fontWeight: '800', marginTop: 5, minHeight: 36 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, gap: 4 },
  price: { color: palette.forest, fontSize: 18, fontWeight: '900', letterSpacing: -0.4 },
  store: { color: palette.muted, fontSize: 9, fontWeight: '700', flexShrink: 1 },
  noPrice: { color: palette.forest, fontSize: 12, fontWeight: '800', marginTop: 8 },
  location: { color: palette.muted, fontSize: 9, marginTop: 3, flexShrink: 1 },
});
