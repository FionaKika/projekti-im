import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '../../components/product-card';
import { useProducts } from '../../context/products';
import { useSavedProducts } from '../../context/saved-products';
import { spacing, type Palette } from '../../design/tokens';
import { useLanguage } from '../../context/language';
import { useTheme } from '../../context/theme';

export default function SavedScreen() {
  const { savedIds } = useSavedProducts();
  const { products: catalog, loading, error } = useProducts();
  const { t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const products = catalog.filter((product) => savedIds.includes(product.id));

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>{t('LISTA IME', 'MY LIST')}</Text>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.title}>{t('Të ruajtura', 'Saved')}</Text>
          <Text style={styles.subtitle}>{t('Produktet që dëshiron t’i kontrollosh përsëri.', 'Products you want to check again.')}</Text>
        </View>
        <View style={styles.countBadge}><Text style={styles.count}>{savedIds.length}</Text></View>
      </View>

      {loading ? <ActivityIndicator style={styles.loading} color={palette.forest} /> : error ? (
        <View style={styles.empty}><Text style={styles.emptyTitle}>{t('Lista nuk u ngarkua', 'Could not load the list')}</Text><Text style={styles.emptyText}>{error}</Text></View>
      ) : products.length ? (
        <View style={styles.grid}>{products.map((product) => <ProductCard key={product.id} product={product} />)}</View>
      ) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><SymbolView name={{ ios: 'heart', android: 'favorite_border', web: 'favorite_border' }} tintColor={palette.forest} size={25} /></View>
          <Text style={styles.emptyTitle}>{t('Nuk ke ruajtur produkte', 'No saved products yet')}</Text>
          <Text style={styles.emptyText}>{t('Ruaj produktet që dëshiron t’i krahasosh më vonë.', 'Save products you want to compare later.')}</Text>
          <Link href="/(tabs)/search" asChild>
            <Pressable style={styles.button} accessibilityRole="button">
              <Text style={styles.buttonText}>{t('Shfleto katalogun', 'Browse the catalog')}</Text>
              <SymbolView name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} tintColor={palette.white} size={15} />
            </Pressable>
          </Link>
        </View>
      )}
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { padding: spacing.page, paddingTop: 23, paddingBottom: 34 },
  kicker: { color: palette.leaf, fontSize: 9, letterSpacing: 1.6, fontWeight: '900' },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6, marginBottom: 21 },
  title: { color: palette.ink, fontSize: 30, fontWeight: '900', letterSpacing: -0.8 },
  subtitle: { color: palette.muted, fontSize: 12, lineHeight: 18, marginTop: 5, maxWidth: 280 },
  countBadge: { width: 44, height: 44, borderRadius: 16, backgroundColor: palette.lime, alignItems: 'center', justifyContent: 'center' },
  count: { color: palette.successInk, fontSize: 15, fontWeight: '900' },
  loading: { marginTop: 28 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  empty: { alignItems: 'center', backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 24, paddingHorizontal: 24, paddingVertical: 32, marginTop: 10 },
  emptyIcon: { width: 58, height: 58, borderRadius: 19, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center', marginBottom: 13 },
  emptyTitle: { color: palette.ink, fontSize: 16, fontWeight: '900', textAlign: 'center' },
  emptyText: { color: palette.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 6, maxWidth: 250 },
  button: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, backgroundColor: palette.accent, borderRadius: 14, paddingHorizontal: 16, marginTop: 20 },
  buttonText: { color: palette.white, fontSize: 12, fontWeight: '800' },
}); }
