import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ProductCard } from '../../components/product-card';
import { useProducts } from '../../context/products';
import { palette, spacing } from '../../design/tokens';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Të gjitha');
  const { products: catalog, loading, error } = useProducts();
  const categories = useMemo(() => ['Të gjitha', ...new Set(catalog.map((product) => product.category))], [catalog]);
  const products = useMemo(() => catalog.filter((product) => {
    const searchText = `${product.name} ${product.brand} ${product.category} ${product.barcode}`.toLocaleLowerCase();
    return searchText.includes(query.trim().toLocaleLowerCase()) && (category === 'Të gjitha' || category === product.category);
  }), [catalog, query, category]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>KATALOGU</Text>
      <Text style={styles.title}>Kërko produkte</Text>
      <Text style={styles.subtitle}>Krahaso produktet dhe çmimet e miratuara në Mitrovicë.</Text>

      <View style={styles.search}>
        <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={palette.muted} size={18} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Emri, marka ose barkodi"
          placeholderTextColor={palette.muted}
          style={styles.input}
          returnKeyType="search"
          accessibilityLabel="Kërko emër, markë ose barkod"
        />
        {query.length > 0 && <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityRole="button" accessibilityLabel="Pastro kërkimin"><SymbolView name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }} tintColor={palette.muted} size={18} /></Pressable>}
        <Link href="/(tabs)/scan" asChild>
          <Pressable style={styles.scanButton} accessibilityRole="button" accessibilityLabel="Skano barkodin">
            <SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.forest} size={21} />
          </Pressable>
        </Link>
      </View>

      {categories.length > 1 && <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.chipActive]} accessibilityRole="button" accessibilityState={{ selected: category === item }}><Text style={[styles.chipText, category === item && styles.chipTextActive]}>{item}</Text></Pressable>)}
      </ScrollView>}

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>{query ? 'Rezultatet' : 'Produktet në katalog'}</Text>
        <Text style={styles.count}>{products.length} produkte</Text>
      </View>

      {loading ? <ActivityIndicator style={styles.loading} color={palette.forest} /> : error ? (
        <View style={styles.empty}><Text style={styles.emptyTitle}>Katalogu nuk u ngarkua</Text><Text style={styles.emptyText}>{error}</Text></View>
      ) : products.length ? (
        <View style={styles.grid}>{products.map((product) => <ProductCard key={product.id} product={product} />)}</View>
      ) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><SymbolView name={{ ios: 'basket', android: 'shopping_basket', web: 'shopping_basket' }} tintColor={palette.forest} size={23} /></View>
          <Text style={styles.emptyTitle}>{catalog.length ? 'Nuk u gjet produkt' : 'Katalogu po plotësohet'}</Text>
          <Text style={styles.emptyText}>{catalog.length ? 'Provo një emër, markë ose barkod tjetër.' : 'Produktet lokale do të shfaqen këtu pasi të shtohen.'}</Text>
        </View>
      )}
      <Text style={styles.disclaimer}>Çmimet publike shfaqen vetëm pasi të miratohen.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
  chipActive: { backgroundColor: palette.forest, borderColor: palette.forest },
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
});
