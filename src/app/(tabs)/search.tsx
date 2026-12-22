import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ProductCard } from '../../components/product-card';
import { useProducts } from '../../context/products';
import { spacing, type Palette } from '../../design/tokens';
import { useLanguage } from '../../context/language';
import { useTheme } from '../../context/theme';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Të gjitha');
  const { t, categoryName } = useLanguage();
  const { products: catalog, loading, error } = useProducts();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const categories = useMemo(() => {
    const order = ['Ushqime', 'Ëmbëlsira', 'Pije', 'Bulmet', 'Pastrimi', 'Kujdes personal'];
    const available = [...new Set(catalog.map((product) => product.category))];
    available.sort((a, b) => {
      const aIndex = order.indexOf(a);
      const bIndex = order.indexOf(b);
      if (aIndex === -1 && bIndex === -1) return a.localeCompare(b, 'sq');
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
    return ['Të gjitha', ...available];
  }, [catalog]);
  const products = useMemo(() => catalog.filter((product) => {
    const searchText = `${product.name} ${product.brand} ${product.category} ${categoryName(product.category)} ${product.barcode ?? ''}`.toLocaleLowerCase();
    return searchText.includes(query.trim().toLocaleLowerCase()) && (category === 'Të gjitha' || category === product.category);
  }), [catalog, query, category, categoryName]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>{t('KATALOGU', 'CATALOG')}</Text>
      <Text style={styles.title}>{t('Kërko produkte', 'Search products')}</Text>
      <Text style={styles.subtitle}>{t('Krahaso produktet dhe çmimet e miratuara në Mitrovicë.', 'Compare products and approved prices in Mitrovica.')}</Text>

      <View style={styles.search}>
        <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={palette.muted} size={18} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('Emri, marka ose barkodi', 'Name, brand or barcode')}
          placeholderTextColor={palette.muted}
          style={styles.input}
          returnKeyType="search"
          accessibilityLabel={t('Kërko emër, markë ose barkod', 'Search by name, brand or barcode')}
        />
        {query.length > 0 && <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityRole="button" accessibilityLabel={t('Pastro kërkimin', 'Clear search')}><SymbolView name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }} tintColor={palette.muted} size={18} /></Pressable>}
        <Link href="/(tabs)/scan" asChild>
          <Pressable style={styles.scanButton} accessibilityRole="button" accessibilityLabel={t('Skano barkodin', 'Scan barcode')}>
            <SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.forest} size={21} />
          </Pressable>
        </Link>
      </View>

      {categories.length > 1 && <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.chipActive]} accessibilityRole="button" accessibilityState={{ selected: category === item }}><Text style={[styles.chipText, category === item && styles.chipTextActive]}>{item === 'Të gjitha' ? t('Të gjitha', 'All') : categoryName(item)}</Text></Pressable>)}
      </ScrollView>}

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>{query ? t('Rezultatet', 'Results') : t('Produktet në katalog', 'Products in catalog')}</Text>
        <Text style={styles.count}>{t(`${products.length} produkte`, `${products.length} products`)}</Text>
      </View>

      {loading ? <ActivityIndicator style={styles.loading} color={palette.forest} /> : error ? (
        <View style={styles.empty}><Text style={styles.emptyTitle}>{t('Katalogu nuk u ngarkua', 'Could not load the catalog')}</Text><Text style={styles.emptyText}>{error}</Text></View>
      ) : products.length ? (
        <View style={styles.grid}>{products.map((product) => <ProductCard key={product.id} product={product} />)}</View>
      ) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><SymbolView name={{ ios: 'basket', android: 'shopping_basket', web: 'shopping_basket' }} tintColor={palette.forest} size={23} /></View>
          <Text style={styles.emptyTitle}>{catalog.length ? t('Nuk u gjet produkt', 'No product found') : t('Katalogu po plotësohet', 'Catalog is being prepared')}</Text>
          <Text style={styles.emptyText}>{catalog.length ? t('Provo një emër, markë ose barkod tjetër.', 'Try another name, brand or barcode.') : t('Produktet lokale do të shfaqen këtu pasi të shtohen.', 'Local products will appear here once they are added.')}</Text>
        </View>
      )}
      <Text style={styles.disclaimer}>{t('Çmimet publike shfaqen vetëm pasi të miratohen.', 'Public prices appear only after approval.')}</Text>
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { padding: spacing.page, paddingTop: 23, paddingBottom: 34 },
  kicker: { color: palette.leaf, fontSize: 9, letterSpacing: 1.6, fontWeight: '900' },
  title: { color: palette.ink, fontSize: 30, lineHeight: 36, fontWeight: '900', letterSpacing: -0.8, marginTop: 6 },
  subtitle: { color: palette.muted, fontSize: 12, lineHeight: 18, marginTop: 5, marginBottom: 18, maxWidth: 310 },
  search: { minHeight: 58, borderRadius: 19, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 14, paddingRight: 9 },
  input: { flex: 1, color: palette.ink, fontSize: 13, minHeight: 50 },
  scanButton: { width: 40, height: 40, borderRadius: 14, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  chips: { gap: 8, paddingTop: 14, paddingBottom: 18 },
  chip: { borderRadius: 18, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 9 },
  chipActive: { backgroundColor: palette.accent, borderColor: palette.accent },
  chipText: { color: palette.muted, fontSize: 11, fontWeight: '700' },
  chipTextActive: { color: palette.white },
  resultsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  resultsTitle: { color: palette.ink, fontSize: 16, fontWeight: '900', letterSpacing: -0.2 },
  count: { color: palette.forest, fontSize: 10, fontWeight: '800', backgroundColor: palette.soft, paddingHorizontal: 9, paddingVertical: 6, overflow: 'hidden', borderRadius: 9 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  loading: { marginTop: 28 },
  empty: { backgroundColor: palette.white, padding: 25, alignItems: 'center', borderRadius: 22, marginTop: 8, borderWidth: 1, borderColor: palette.line },
  emptyIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  emptyTitle: { color: palette.ink, fontSize: 15, fontWeight: '800', textAlign: 'center' },
  emptyText: { color: palette.muted, fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 5 },
  disclaimer: { color: palette.muted, fontSize: 9, textAlign: 'center', marginTop: 15 },
}); }
